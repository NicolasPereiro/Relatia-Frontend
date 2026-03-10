function NotFound() {
    return (
        <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 to-indigo-950">
            <div className="text-6xl font-bold text-indigo-300 mb-4 animate-bounce">
                404
            </div>
            <div className="text-xl text-slate-200 mb-8">
                Page not found
            </div>
        </div>
    );
}

export default NotFound;
