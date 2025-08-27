
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-300 h-200 relative">
        
        {/* Texto arriba de la card alineado a la derecha */}
        <div className="absolute top-4 right-4">
          <p className="text-sm text-gray-500">
            Don’t have an account?{" "}
            <a href="#" className="text-black font-extrabold hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* Contenido en 2 columnas */}
        <div className="grid grid-cols-1 md:grid-cols-2 pr-20 h-full">
          {/* Columna Izquierda */}
          <div className="bg-gray-300 py-3 px-0.1 h-195 w-120 flex items-center rounded-2xl mt-2 ml-2 justify-center">
            <img
              src="/imagen1.png"
              className="h-160 object-contein"
            />
          </div>

          {/* Columna Derecha */}
          <div className="flex flex-col justify-center p-10">
            <h3 className="text-4xl text-black font-bold mb-6">Sign in</h3>
            <span className="materia font-bold text-black mr-2">Sing in with Open account</span>

            {/* Botones de Google & Apple */}
            <div className="flex gap-4 mb-8 mt-6">
              <button className="flex-1 border rounded-lg py-2 flex items-center border-gray-200 text-black justify-center gap-2 hover:bg-gray-50">
                <img src="/imagengogle.png" alt="Google" className="w-5 h-5" />
                Google
              </button>
              <button className="flex-1 border rounded-lg py-2 text-black border-gray-200 flex items-center justify-center gap-2 hover:bg-gray-100">
                <img src="/imagenAplee.png" alt="Apple" className="w-5 h-5" />
                Apple ID
              </button>
            </div>

            <div className="mb-2">
              <span className="px-1 text-sm font-semibold text-black">
                Or continue with email address
              </span>
            </div>

            <form className="flex flex-col gap-4">
              <div className="flex items-center bg-gray-100 border-gray-200 border rounded-lg px-3 py-2">
                <span className="material-icons text-black mr-2">mail</span>
                <input
                  type="email"
                  placeholder="tam@ui8.net"
                  className="flex-1 outline-none"
                />
              </div>
              <div className="flex items-center bg-gray-100 border-gray-200 border rounded-lg px-3 py-2">
                <span className="material-icons text-black mr-2">lock</span>
                <input
                  type="password"
                  placeholder="****"
                  className="flex-1 outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-4xl py-3 font-semibold hover:bg-blue-700"
              >
                Start trading
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}














