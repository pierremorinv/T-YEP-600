import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { profile } from "bun:jsc";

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

export async function linkNewStudentOffice(
  sessionHeaders: Record<string, string>
) {
  const api = treaty(app);

  await api["student-offices"].post(
    {
      schoolName: "Test School",
      domain: "bde.com",
    },
    { headers: sessionHeaders }
  );

  const { data: user } = await api.users.get({ headers: sessionHeaders });

  const newUser = {
    login: user!.login,
    email: user!.email,
    fullName: user!.fullName,
    phone: user!.phone,
    profilePictureUrl: user!.profilePictureUrl,
    schoolEmail: "testos@bde.com",
    password: "test_pass",
  };
  await api.users.put(newUser, { headers: sessionHeaders });
}
