function Contact() {
  return (
    <>
      <div
        className="px-[6%] lg:px-[8%] py-20 contact flex justify-center md:justify-end"
        id="contact"
      >
        <div className="bg-white w-108 px-6 py-4 rounded-md">
          <h2 className="text-black text-3xl font-bold Rethink">
            Have question? <br /> Get in touch!
          </h2>
          <div className="space-y-5 pt-4">
            <div className="">
              <input
                type="text"
                placeholder="Name"
                className="border border-gray-500 w-full px-4 py-2 text-black Rethink font-medium hover:border-(--prim) outline-none rounded-md"
              />
            </div>
            <div className="">
              <input
                type="email"
                placeholder="Email"
                className="border border-gray-500 w-full px-4 py-2 text-black Rethink font-medium hover:border-(--prim) outline-none rounded-md"
              />
            </div>
            <div className="">
              <input
                type="text"
                placeholder="Subject"
                className="border border-gray-500 w-full px-4 py-2 text-black Rethink font-medium hover:border-(--prim) outline-none rounded-md"
              />
            </div>
            <div className="">
              <textarea
                rows={3}
                placeholder="Message"
                className="border border-gray-500 w-full px-4 py-2 text-black Rethink font-medium hover:border-(--prim) outline-none rounded-md"
              />
            </div>
            <button className="w-full text-white Rethink text-lg py-2 rounded-md font-semibold bg-(--prim) transition-all duration-300 cursor-pointer hover:bg-[#a99246]">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
