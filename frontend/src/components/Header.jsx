import { useAuth } from "../context/AuthContext";

function Header() {

    const { user, logout } = useAuth();

    return (
        <header className="bg-indigo-600 text-white p-6">

            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold">
                        Expense Tracker
                    </h1>

                    <p className="mt-2 text-indigo-100">
                        Track your expenses and manage your budget
                    </p>
                </div>

                <div className="flex items-center gap-4">

                    <span className="font-medium">
                        Hi, {user?.name}
                    </span>

                    <button
                        onClick={logout}
                        className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium cursor-pointer hover:bg-indigo-100"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </header>
    );
}

export default Header;