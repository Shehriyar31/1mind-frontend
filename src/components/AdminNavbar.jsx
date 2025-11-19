import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function AdminNavbar() {
  const [requestCount, setRequestCount] = useState(0);
  const [depositCount, setDepositCount] = useState(0);

  useEffect(() => {
    loadRequestCount();
    loadDepositCount();
    // Refresh count every 30 seconds
    const interval = setInterval(() => {
      loadRequestCount();
      loadDepositCount();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadRequestCount = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/account-requests');
      const data = await response.json();
      const pendingRequests = data.filter(req => req.status === 'pending');
      setRequestCount(pendingRequests.length);
    } catch (error) {
      console.error('Failed to load request count');
    }
  };

  const loadDepositCount = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/deposit-requests');
      const data = await response.json();
      const pendingDeposits = data.filter(req => req.status === 'pending');
      setDepositCount(pendingDeposits.length);
    } catch (error) {
      console.error('Failed to load deposit count');
    }
  };

  return (
    <div className="admin-navbar mb-4">
      <Container>
        <div className="d-flex justify-content-between align-items-center py-2">
          <span className="text-light fw-bold">1MINDEXCH - Admin Panel</span>
        </div>
        <div className="row">
          <div className="col-12">
            <Nav className="justify-content-center mb-2">
              <Nav.Link as={Link} to="/Admin/Dashboard" className="admin-nav-link">
                <i className="bi bi-speedometer2 me-2"></i>Dashboard
              </Nav.Link>
              <Nav.Link as={Link} to="/Account" className="admin-nav-link">
                <i className="bi bi-people me-2"></i>Users
              </Nav.Link>
              <Nav.Link as={Link} to="/Add/Exchange/Account" className="admin-nav-link">
                <i className="bi bi-plus-circle me-2"></i>Add Exchange
              </Nav.Link>
              <Nav.Link as={Link} to="/Add/Account" className="admin-nav-link">
                <i className="bi bi-bank me-2"></i>Add Bank Account
              </Nav.Link>
            </Nav>
          </div>
          <div className="col-12">
            <Nav className="justify-content-center">
              <Nav.Link as={Link} to="/Deposit/Requests" className="admin-nav-link">
                <i className="bi bi-arrow-down-circle me-2"></i>Deposit Requests
                {depositCount > 0 && (
                  <Badge bg="danger" className="ms-2">{depositCount}</Badge>
                )}
              </Nav.Link>
              <Nav.Link as={Link} to="/Withdraw/Requests" className="admin-nav-link">
                <i className="bi bi-arrow-up-circle me-2"></i>Withdraw Requests
              </Nav.Link>
              <Nav.Link as={Link} to="/View/New/AccountRequest" className="admin-nav-link">
                <i className="bi bi-person-check me-2"></i>Account Requests
                {requestCount > 0 && (
                  <Badge bg="danger" className="ms-2">{requestCount}</Badge>
                )}
              </Nav.Link>
              <Nav.Link as={Link} to="/Accounts/Approved" className="admin-nav-link">
                <i className="bi bi-check-circle me-2"></i>Approved Accounts
              </Nav.Link>
              <Nav.Link as={Link} to="/View/Complaints" className="admin-nav-link">
                <i className="bi bi-chat-dots me-2"></i>View Complaints
              </Nav.Link>
            </Nav>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default AdminNavbar;