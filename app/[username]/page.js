// import React from "react";


// const Username = ({ params }) => {


//   return (
//     <div>
//       {/* {params.username} */}
//       <div className="cover relative">
//         <img
//           className="w-full"
//           src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/18.gif?token-hash=2vOo9TQgrnL3x9ZV6_eh3p9Ulm8lMQmfZonf9gApV5Q%3D&amp;token-time=1759536000"
//           alt=""
//           elementtiming="Creator Public Page : Base Page"
//           data-is-key-element="true"
//         ></img>
//         <div className="profilepic w-full">
//           <img
//             className="w-35 h-35 absolute left-220 top-100 rounded-full border-1px"
//             data-tag="creator-public-page-avatar"
            
//             src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/aa52624d1cef47ba91c357da4a7859cf/eyJoIjozNjAsInciOjM2MH0%3D/4.gif?token-hash=ALMpgqJddgOd1C9dpCByNsTc3nh7sxKT5sUF3UhJ3as%3D&amp;token-time=1758326400"
//             alt=""
//           ></img>
//         </div>
//       </div>
//       <div className=" flex flex-col justify-center items-center gap-2 my-22 content">
//         <div className="font-bold text-lg">@{params.username}</div>
//         <div className="text-slate-400">Creating Animated art for VTT's</div>
//         <div className="text-slate-400">
//           9,719 members . 82 posts. $15,450/release
//         </div>
//         {/* NOW PAYMENT LEADERBOARD MAKE PAYMENT INTERFACE BEGINS
//         1. LEADERBOARD     2. MAKE PAYMENT */}
//         <div className="payment flex gap-3 w-[80%] mb-11 mt-11">
//           <div className="supporters w-1/2 bg-slate-900 rounded-lg text-white p-10">
//             <h2 className="font-bold text-lg">Supporters</h2>
//             <ul>
//               <li className="flex gap-2 mt-3 m-3 items-center">
//                 <img className="w-10 rounded-full" src="avatar.png" alt="" />
//                 <span className="flex items-center">
//                   Shubham donated <span className="font-bold mx-1"> $30 </span>with a
//                   message "Carry On, Hero"
//                 </span>
//               </li>
//               <li className="flex gap-2 mt-3 m-3 items-center">
//                 <img className="w-10 rounded-full" src="avatar.png" alt="" />
//                 <span className="flex items-center">
//                   Shubham donated <span className="font-bold mx-1"> $30 </span>with a
//                   message "Carry On, Hero"
//                 </span>
//               </li>
//               <li className="flex gap-2 mt-3 m-3 items-center">
//                 <img className="w-10 rounded-full" src="avatar.png" alt="" />
//                 <span className="flex items-center">
//                   Shubham donated <span className="font-bold mx-1"> $30 </span>with a
//                   message "Carry On, Hero"
//                 </span>
//               </li>
//               <li className="flex gap-2 mt-3 m-3 items-center">
//                 <img className="w-10 rounded-full" src="avatar.png" alt="" />
//                 <span className="flex items-center">
//                   Shubham donated <span className="font-bold mx-1"> $30 </span>with a
//                   message "Carry On, Hero"
//                 </span>
//               </li>
//               <li className="flex gap-2 mt-3 m-3 items-center">
//                 <img className="w-10 rounded-full" src="avatar.png" alt="" />
//                 <span className="flex items-center">
//                   Shubham donated <span className="font-bold mx-1"> $30 </span>with a
//                   message "Carry On, Hero"
//                 </span>
//               </li>
//             </ul>
//           </div>
//           <div className="makePayment w-1/2 bg-slate-900 rounded-lg text-white p-10">
//             <h2 className="text-2xl font-bold my-5">Make a Payment</h2>
//             <div className="flex flex-col gap-2">
//               <input
//                 type="text"
//                 className="w-full p-3 rounded-lg bg-slate-800"
//                 placeholder="Enter Name"
//               />
//               <input
//                 type="text"
//                 className="w-full p-3 rounded-lg bg-slate-800"
//                 placeholder="Write a Message"
//               />
//               <input
//                 type="text"
//                 className="w-full p-3 rounded-lg bg-slate-800"
//                 placeholder="Enter Amount"
//               />
//               <button className="bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800 h-10 rounded-lg hover:cursor-pointer">
//                 Pay
//               </button>
//             </div>
//             <div className="flex gap-5 mt-5 payment-shortcut">
//               <button className="bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800 h-10 p-2 rounded-lg hover:cursor-pointer">
//                 Pay $10
//               </button>
//               <button className="bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800 h-10 p-2 rounded-lg hover:cursor-pointer">
//                 Pay $20
//               </button>
//               <button className="bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800 h-10 p-2 rounded-lg hover:cursor-pointer">
//                 Pay $30
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Username;
//This code is modified and moved to another file that is inside components/PaymentPage.js and wo component yahan use krliya import krke


import React from 'react'
import PaymentPage from '../components/PaymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'
const Username = async ({ params }) => {

  // If the username is not present in the database, show a 404 page
  const checkUser = async () => {
    await connectDb()
    let u = await User.findOne({ username: params.username})
    if (!u) {
      return notFound()
    }
  }
  await checkUser()



  return (
    <>
      <PaymentPage username={params.username} />
    </>
  )
}

export default Username
 
export async function generateMetadata({ params }) {
  return {
    title: `Support ${params.username} - Get Me A Chai`,
  }
}
