// import { prisma } from '@/app/lib/prisma'
// import Link from 'next/link';
// import React from 'react'
// async function DetailUser({ params }: { params: Promise<{ id: number }> }) {
//     const { id } = await params;
//     const data = await prisma.users.findFirst({
//         where: { UserID: Number(id) },
//         include: {
//             tasks: true
//         }
//     })
//     return (
//         <div>
//             <h1>{data?.UserName}</h1>
//             <ul>
//                 {
//                     data?.tasks.map((t: any) => (
//                         <li key={t.TaskID}>{t.TaskTitle}</li>
//                     ))
//                 }
//             </ul>
//             <Link href={"/users"}>Back</Link>
//         </div>
//     )
// }
// export default DetailUser

import { prisma } from '@/app/lib/prisma'
import Link from 'next/link'
import React from 'react'

async function DetailUser({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params

  const data = await prisma.users.findFirst({
    where: { UserID: Number(id) },
    include: {
      tasks: true,
    },
  })

  if (!data) {
    return (
      <div className="text-center mt-20 text-gray-600">
        User not found
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4">
      {/* User Card */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {data.UserName}
        </h1>
        <p className="text-gray-500">
          User ID: {data.UserID}
        </p>
      </div>

      {/* Task List */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Tasks
        </h2>

        {data.tasks.length > 0 ? (
          <ul className="space-y-3">
            {data.tasks.map((t) => (
              <li
                key={t.TaskID}
                className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg border hover:shadow transition"
              >
                <span className="text-gray-700">
                  {t.TaskTitle}
                </span>

                <span className="text-sm text-gray-400">
                  #{t.TaskID}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 italic">
            No tasks assigned to this user.
          </p>
        )}
      </div>

      {/* Back Button */}
      <div className="mt-6">
        <Link
          href="/users"
          className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ← Back to Users
        </Link>
      </div>
    </div>
  )
}

export default DetailUser
