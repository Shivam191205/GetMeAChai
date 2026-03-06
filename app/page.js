import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex justify-center items-center flex-col p-10">
        <div className="heading flex items-center  mb-4">
          <span className="mb-7">
            <img width={100} height={100} src="/tea.gif" alt="" />
          </span>
          <h1 className="text-5xl text font-bold text-white mb-4">
            Welcome to GetMeAChai
          </h1>
        </div>

        <p className="text-lg text-white mb-8">
          A platform to support your favorite content creators by supporting and funding them. Join our community and help your favorite creators thrive!
        </p>
        <div className="flex gap-4">
          <button className="cursor-pointer relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-md group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
            <span className="relative px-4 py-2.5 transition-all duration-75 bg-white rounded-md group-hover:bg-transparent leading-5">
              Get Started
            </span>
          </button>
          <button className="cursor-pointer relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-md group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
            <span className="relative px-4 py-2.5 transition-all duration-75 bg-white rounded-md group-hover:bg-transparent leading-5">
              Read More
            </span>
          </button>
        </div>
      </div>
      <div className="bg-white opacity-10 h-1"></div>
      <div className="container mx-auto py-12">
        <h2 className="text-white text-center text-2xl font-bold pb-10 ">Your fans can buy you a chai</h2>
        <div className="flex justify-around items-center">
          <div className="items text-white space-y-3 flex flex-col items-center justify-center">
            <img width={100} height={100} className="rounded-full bg-slate-400 p-2" src="/man.gif" alt="man" />
            <p className="font-bold">Fans want to help</p>
            <p>Your fans are available for you to help</p>
          </div>
          <div className="items text-white space-y-3 flex flex-col items-center justify-center">
            <img width={100} height={100} className="rounded-full bg-slate-400 p-2" src="/man.gif" alt="man" />
            <p className="font-bold">Fans want to help</p>
            <p>Your fans are available for you to help</p>
          </div>
          <div className="items text-white space-y-3 flex flex-col items-center justify-center">
            <img width={100} height={100} className="rounded-full bg-slate-400 p-2" src="/group.gif" alt="man" />
            <p className="font-bold">Fans want to help</p>
            <p>Your fans are available for you to help</p>
          </div>
        </div >
      </div>

      <div className="bg-white opacity-10 h-1"></div>

      <div className="container mx-auto py-12">
        <h2 className="text-white text-center text-2xl font-bold pb-10 ">Learn more about us</h2>
        <div className="flex justify-around items-center">
          <div className="items text-white space-y-3 flex flex-col items-center justify-center">
            <iframe width="560" height="315" src="https://www.youtube.com/embed/Xr9wJFQfaWw?si=si3is6EMeqPBDJvZ" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            <p className="font-bold text-xl">Support us</p>
          </div>

        </div >
      </div>
    </>
  );
}
