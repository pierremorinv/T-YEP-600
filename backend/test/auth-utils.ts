import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";

// can be used in tests to register a new user, login
// and get the corresponding session headers
export async function newUserSession(): Promise<Record<string, string>> {
  const api = treaty(app);

  let user: any = {
    login: "testuser",
    email: "test@bde.com",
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

  return { cookies: new Headers(headers).get("set-cookie")! };
}
