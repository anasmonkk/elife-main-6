import { mayListSamrambhakaUsers } from "./authorization.ts";

Deno.test("Samrambhaka user listing is limited to verified Super Admins", () => {
  if (!mayListSamrambhakaUsers(true)) throw new Error("Verified Super Admins must be allowed");
  if (mayListSamrambhakaUsers(false)) throw new Error("Other sessions must not access Samrambhaka account details");
});