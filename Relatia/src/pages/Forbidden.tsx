function NotFound() {
    return (
        <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 to-indigo-950">
            <div className="text-6xl font-bold text-indigo-300 mb-4 animate-bounce">
                403
            </div>
            <div className="text-xl text-slate-200 mb-8">
                Forbidden: You don't have permission to access this page.
            </div>
        </div>
    );
}

export default NotFound;
