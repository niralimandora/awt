import { users } from '@/app/generated/prisma/browser';
import { prisma } from '@/app/lib/prisma'
import Link from 'next/link';
import React from 'react'
import DeleteButton from '@/app/ui/DeleteButton';
async function UserList() {
    const data = await prisma.users.findMany();
    return (
        <div>
            <table>
                <tbody>
                    {
                        data.map((u: users) => (
                            <tr key={u.UserID}>
                                <td>{u.UserName}</td>
                                <td><Link href={"/users/" + u.UserID}>Detail</Link></td>
                                <td>
                                    <DeleteButton id={u.UserID} />
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default UserList