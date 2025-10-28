import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'


function Layout(){
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [displayName, setDisplayName] = useState(localStorage.getItem('name') || '');
    const [displayUserId, setDisplayUserId] = useState(localStorage.getItem('userid') || '');
    const navigate = useNavigate();

    useEffect(() => {
        setDisplayName(localStorage.getItem('name') || '');
        setDisplayUserId(localStorage.getItem('userid') || '');
    }, []);

    return <>
        <div className={`page-wrapper ${sidebarOpen ? 'active-sidebar' : ''}`} data-page-header>
            <div className="sidebar">
                <div className="upper-section">
                    <h2 className="logo">LOGO</h2>
                    <button className="btn collapse-menu" type="button" onClick={() => setSidebarOpen(false)}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                <div className="middle-section">
                    <nav className="sidenav">
                        <ul>
                            <li>
                                <NavLink to="/dashboard/bloodbanks" className={({isActive})=> isActive ? 'active' : ''}>
                                    <div className="icon-area"><i className="bi bi-shield-fill-plus"></i></div>
                                    <p>Blood Banks</p>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/searchdonors" className={({isActive})=> isActive ? 'active' : ''}>
                                    <div className="icon-area"><i className="bi bi-search"></i></div>
                                    <p>Search Donors</p>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/dashboard/donationrequest" className={({isActive})=> isActive ? 'active' : ''}>
                                    <div className="icon-area"><i className="bi bi-chat-left-dots-fill"></i></div>
                                    <p>Donation Request</p>
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="bottom-section">
                    <NavLink to="/dashboard/registerdonor" className="btn btn-red">Register as Donor</NavLink>
                    <button className="btn btn-outline-red" onClick={() => { localStorage.clear(); navigate('/'); }}>Log out</button>
                </div>
            </div>
            <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)}></div>

            <main className="main-wrapper">
                <header className="header">
                    <div className="header-wrapper">
                        <div className="left-area">
                            <button className="btn" type="button" onClick={() => setSidebarOpen(true)}>
                                <i className="bi bi-list"></i>
                            </button>
                        </div>
                        <div className="right-area">
                            <div className="profile-card">
                                <div className="img-area">
                                    {/* Replace with your user image if needed */}
                                </div>
                                <div className="user-details-area">
                                    <p className="username">{displayName || 'User'}</p>
                                    <p className="user-id">{displayUserId ? `ID-${displayUserId}` : ''}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="content-wrapper">
                    <div className="container-fluid">
                        <Outlet />
                    </div>
                </div>

                <footer className="footer">
                    <div className="footer-wrapper">
                        <div className="left-area">
                            <p>2023 Developed and Maintained by Velocity.</p>
                        </div>
                        <div className="right-area">
                            <p>Technical Support by Velocity.</p>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    </>
}

export default Layout;