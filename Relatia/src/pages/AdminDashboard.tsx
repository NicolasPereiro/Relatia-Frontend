function AdminDashboard(){
    const email = localStorage.getItem('email');
    const username = email ? email.split('@')[0] : 'User';
    return(
        <div className="flex flex-col items-center w-full min-h-screen">
            <h1 className="text-4xl font-bold text-center mt-12 mb-8">Welcome, {username} ({email})</h1>
        </div>
    );
}

export default AdminDashboard;
