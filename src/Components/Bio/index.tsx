export default function Bio() {
  return (
    <>
      <div className="text-left flex flex-col gap-3">
        <h4 className="text-gray-200">Hi there,</h4>
        <p>
          <span className="text-gray-400 mr-3">I'm</span>{" "}
          <span className="text-3xl text-gray-700">Amine Charichi</span>{" "}
        </p>
        <p className="text-gray-400">
          I am a{" "}
          <span className="text-gray-800 hover:text-black hover:cursor-pointer">
            software developer
          </span>{" "}
          with a strong background in building web applications using
          technologies like{" "}
          <span className="text-gray-800 hover:text-black hover:cursor-pointer">
            React
          </span>
          ,{" "}
          <span className="text-gray-800 hover:text-black hover:cursor-pointer">
            Node.js
          </span>
          , and{" "}
          <span className="text-gray-800 hover:text-black hover:cursor-pointer">
            PHP
          </span>
          . Continuously learning new tools and concepts everyday.
        </p>
      </div>
    </>
  );
}
