import ClientApi from "@/shared/api/clientApi";
import { BanUser } from "@/shared/lib/types/userList";

export async function getBanUsersList() {
  const res = await ClientApi(`/api/v1/users/me/blocks`, {
    method: "GET",
  });

  if (!res.ok) {
    return null;
  }

  return (await res.json()) as BanUser[];
}
