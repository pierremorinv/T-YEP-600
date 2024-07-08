import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";

// Can be used in tests to register a new user, login
// and get the corresponding session headers.
// The returned function must be called at the end of
// the test to clean up the created user.
export async function newUserSession(): Promise<
  [Record<string, string>, () => void]
> {
  const api = treaty(app);

  // FIXME: add student office

  let user: any = {
    login: "testuser",
    email: "test@mail.com",
    schoolEmail: "test@bde.com",
    password: "test_pass",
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
