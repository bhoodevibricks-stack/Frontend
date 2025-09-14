import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router-dom';

const linkBase = 'px-3 py-2 rounded-md text-sm font-medium transition-colors';
const getLinkClass = ({ isActive }) =>
	`${linkBase} ${isActive ? 'bg-white/20 text-white' : 'text-white hover:bg-white/10'}`;

function Navbar() {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [userData, setUserData] = useState(null);
	const navigate = useNavigate();

	// Check if user is logged in
	useEffect(() => {
		const checkUserData = () => {
			const storedUserData = localStorage.getItem('userData');
			console.log('Navbar checking user data:', storedUserData);
			if (storedUserData) {
				try {
					const parsedData = JSON.parse(storedUserData);
					console.log('Navbar setting user data:', parsedData);
					setUserData(parsedData);
				} catch (error) {
					console.error('Error parsing user data:', error);
				}
			} else {
				console.log('Navbar: No user data found');
				setUserData(null);
			}
		};

		// Check on initial load
		checkUserData();

		// Listen for custom login event
		const handleLogin = () => {
			checkUserData();
		};

		// Listen for custom logout event
		const handleLogoutEvent = () => {
			setUserData(null);
		};

		window.addEventListener('userLogin', handleLogin);
		window.addEventListener('userLogout', handleLogoutEvent);

		return () => {
			window.removeEventListener('userLogin', handleLogin);
			window.removeEventListener('userLogout', handleLogoutEvent);
		};
	}, []);

	const handleLogout = () => {
		localStorage.removeItem('userEmail');
		localStorage.removeItem('userData');
		setUserData(null);
		// Dispatch custom logout event
		window.dispatchEvent(new CustomEvent('userLogout'));
		navigate('/');
	};

	return (
		<div className="min-h-screen bg-gray-50 text-slate-800">
			<nav className="bg-[#4169E1] text-white">
				<div className="mx-auto max-w-6xl px-4">
					<div className="flex h-16 items-center justify-between">
						<div className="text-xl font-semibold">Bhoodevi</div>

						{/* Desktop links */}
						<div className="hidden items-center space-x-1 md:flex">
							<NavLink to="/" end className={getLinkClass}>Home</NavLink>
							<NavLink to="/about" className={getLinkClass}>About</NavLink>
							<NavLink to="/service" className={getLinkClass}>Service</NavLink>
							<NavLink to="/product" className={getLinkClass}>Product</NavLink>
							<NavLink to="/cart" className={getLinkClass}>Cart</NavLink>
							{userData && (
								<NavLink to="/my-orders" className={getLinkClass}>My Orders</NavLink>
							)}
							
							{userData ? (
								<div className="flex items-center space-x-2">
									<span className="text-sm">Welcome, {userData.name}</span>
									<button 
										onClick={handleLogout}
										className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-white/10 transition-colors"
									>
										Logout
									</button>
								</div>
							) : (
								<NavLink to="/login" className={getLinkClass}>Login</NavLink>
							)}
						</div>

						{/* Mobile menu button */}
						<button
							className="inline-flex items-center justify-center rounded-md p-2 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 md:hidden"
							aria-label="Toggle navigation menu"
							aria-expanded={isMobileMenuOpen}
							onClick={() => setIsMobileMenuOpen((open) => !open)}
						>
							{!isMobileMenuOpen ? (
								/* Hamburger icon */
								<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
								</svg>
							) : (
								/* Close icon */
								<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
								</svg>
							)}
						</button>
					</div>
				</div>

				{/* Mobile dropdown */}
				{isMobileMenuOpen && (
					<div className="md:hidden">
						<div className="space-y-1 px-4 pb-4">
							<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/" end className={getLinkClass}>Home</NavLink>
							<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/about" className={getLinkClass}>About</NavLink>
							<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/service" className={getLinkClass}>Service</NavLink>
							<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/product" className={getLinkClass}>Product</NavLink>
							<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/cart" className={getLinkClass}>Cart</NavLink>
							{userData && (
								<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/my-orders" className={getLinkClass}>My Orders</NavLink>
							)}
							
							{userData ? (
								<div className="pt-2 border-t border-white/20">
									<div className="px-3 py-2 text-sm text-white/80">
										Welcome, {userData.name}
									</div>
									<button 
										onClick={() => {
											handleLogout();
											setIsMobileMenuOpen(false);
										}}
										className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-white/10 transition-colors"
									>
										Logout
									</button>
								</div>
							) : (
								<NavLink onClick={() => setIsMobileMenuOpen(false)} to="/login" className={getLinkClass}>Login</NavLink>
							)}
						</div>
					</div>
				)}
			</nav>
			
			{/* Main content area with Outlet for child routes */}
			<main className="mx-auto max-w-6xl px-4 py-8">
				<Outlet />
			</main>
		</div>
	);
}

export default Navbar;


