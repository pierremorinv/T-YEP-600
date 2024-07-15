import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { studentOffice } from "../src/schema";
import { studentOffice as studentOfficeTable } from "../src/schema";
import { eq } from "drizzle-orm";

// Can be used in tests to register a new user, login
// and get the corresponding session headers.
// The returned function must be called at the end of
// the test to clean up the created user.
export async function newUserSession(): Promise<
  [Record<string, string>, () => void]
> {
  const api = treaty(app);

  let user: any = {
    login: "testuser",
    password: "test_pass",
    email: "testos@mail.com",
    fullName: "John Tester",
    phone: "+33606060606",
  };
  await api.users.register.post(user);

  const credentials = {
    login: user.login,
    password: user.password,
  };
  const { headers } = await api.users.login.post(credentials);

  const sessionHeaders = { cookie: new Headers(headers).get("set-cookie")! };
  const removeUser = async () => {
    await api.users.delete({}, { headers: sessionHeaders });
  };

  return [sessionHeaders, removeUser];
}

export async function linkStudentOffice(
  sessionHeaders: Record<string, string>,
  id?: number,
) {
  const api = treaty(app);

  let domain: string;
  if (!id) {
    domain = "test-school.com";
    const [studentOffice] = await app.decorator.db
      .insert(studentOfficeTable)
      .values({
        schoolName: "Test School",
        domain,
      })
      .returning();
    id = studentOffice.id;
  } else {
    const studentOffice = await app.decorator.db.query.studentOffice.findFirst({
      where: eq(studentOfficeTable.id, id),
    });
    if (!studentOffice) {
      throw new Error("invalid student office id");
    }
    domain = studentOffice.domain;
  }

  const { data: user } = await api.users.get({ headers: sessionHeaders });

  const newUser = {
    login: user!.login,
    email: user!.email,
    fullName: user!.fullName,
    phone: user!.phone,
    profilePictureUrl: user!.profilePictureUrl,
    schoolEmail: `testos@${domain}`,
    password: "test_pass",
    studentOfficeId: id,
  };
  await api.users.put(newUser, {
    headers: sessionHeaders,
  });

  return async () => {
    await app.decorator.db
      .delete(studentOfficeTable)
      .where(eq(studentOfficeTable.id, id));
  };
}
