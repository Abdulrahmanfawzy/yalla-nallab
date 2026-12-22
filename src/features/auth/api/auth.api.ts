import { OwnerLoginCredentials, OwnerLoginResponse } from "../types/auth.types";


export async function loginOwner( { identifier, password }:OwnerLoginCredentials): Promise<OwnerLoginResponse> {
 
        const response = await fetch(`${process.env.API}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ identifier, password }),
        });
     
        const data = await response.json();

           if (!response.ok || !data.success) {
            throw new Error(`HTTP error! : ${data.message}`);
        }

        return data;
    
}


export async function logoutOwner(accessToken: string) {
  const response = await fetch(`${process.env.API}/api/auth/logout`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Logout failed");
  }

  return data;
}

