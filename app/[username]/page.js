import React from "react"

const Username = async ({ params }) => {
  const { username } = await params

  return (<>
    <div className="text-white text-2xl relative">

      <img src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxNjAwLCJ3ZSI6MX0%3D/20.gif?token-hash=py2NffPgVZJ_D3KVIWQy3gULEUawvLTB1KS-4uTwq2I%3D&token-time=1775260800" alt="" />

      <div className="profilepic border-white border-2 absolute -bottom-10 right-[46%] rounded-full">
        <img className="rounded-full" width={120} height={200} src="https://img.freepik.com/free-photo/little-cat-sitting-grass_1150-17019.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
      </div>

    </div>
    <div className="flex justify-center items-center gap-2 flex-col text-white">
      <div className="info  font-bold text-3xl mt-13 px-16">
        @{username}
      </div>
      <div className="text-slate-400">
        Creating Animated art for VTT's
      </div>
      <div className="text-slate-400">
        23,218 members . 108 posts . $17,450/release
      </div>
    </div>
    <div className="payment w-[80vw] mx-auto mt-10 flex gap-4 my-10">
      <div className="supporters w-1/2 bg-slate-00 border-2 border-violet-200 rounded-lg p-4">
        <h2 className="text-2xl font-bold text-white mb-4 mx-7">Supporters</h2>
        <ul className="mx-10 text-white text-lg">
          <li className="flex items-center gap-2">
            <img width={33} src="avatar.gif" alt="user-avtar" />
            <span>
              Shubham donated you <span className="font-bold">Rs. 50</span> with a message "I support you"
            </span>
          </li>
          <li className="flex items-center gap-2">
            <img width={33} src="avatar.gif" alt="user-avtar" />
            <span>
              Shubham donated you <span className="font-bold">Rs. 50</span> with a message "I support you"
            </span>
          </li>
          <li className="flex items-center gap-2">
            <img width={33} src="avatar.gif" alt="user-avtar" />
            <span>
              Shubham donated you <span className="font-bold">Rs. 50</span> with a message "I support you"
            </span>
          </li>

        </ul>
      </div>
      <div className="pay w-1/2 bg-violet-00 border-2 border-violet-200 rounded-lg p-4">
        <h2 className="text-2xl font-bold text-white mb-4 mx-7">Make a payment</h2>
        <input className="w-full mb-4 p-2 rounded bg-white" type="text" placeholder="Enter amount to pay" />
        <input className="w-full mb-4 p-2 rounded bg-white" type="text" placeholder="Enter your name " />
        <input className="w-full mb-4 p-2 rounded bg-white" type="text" placeholder="Enter your message " />
        <div className="text-center">

          <button type="button" className="text-white cursor-pointer bg-[#2557D6] hover:bg-[#2557D6]/90 focus:ring-4 focus:ring-[#2557D6]/50 box-border border border-transparent focus:outline-none font-medium leading-5 rounded-base text-sm px-4 py-2.5 text-center inline-flex items-center dark:focus:ring-[#2557D6]/50 rounded">
            <img width={50} className="mr-4" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBLlFEtwg5TN0kHmJ299cqrBfK4hbNd3Dhkw&s" alt="" />
            Pay with RazorPay
          </button>
        </div>


        {/* Or pay from these give amounts */}

        <div className="flex gap-4 mt-4">
          <button className="w-full cursor-pointer hover:bg-purple-200 bg-white text-black font-bold py-2 px-4 rounded">Pay Rs. 50</button>
          <button className="w-full cursor-pointer hover:bg-purple-200 bg-white text-black font-bold py-2 px-4 rounded">Pay Rs. 100</button>
          <button className="w-full cursor-pointer hover:bg-purple-200 bg-white text-black font-bold py-2 px-4 rounded">Pay Rs. 200</button>
        </div>
      </div>

    </div>
  </>
  )
}

export default Username