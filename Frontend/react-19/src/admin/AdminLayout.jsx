"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  Select,
  FormControl,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Link,
} from "@mui/material";
import { Inventory, People, AccountCircle } from "@mui/icons-material";
import axios from "axios";

const drawerWidth = 240;

export default function LaundryOrbitDashboard() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);

  const currencyFormatter = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  });

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:5050/api/orders");
      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
      await axios.put(
        `http://localhost:5050/api/orders/admin/update-status/${orderId}`,
        {
          status: newStatus,
        }
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredOrders = orders
    .filter(
      (order) =>
        order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order._id?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const inProgressOrders = orders.filter(
    (o) => o.status === "in-progress"
  ).length;
  const totalRevenue = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userInfo");
    localStorage.clear();
    window.location.href = "/admin/login"; // instead of navigate()
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "warning";
      case "in-progress":
        return "info";
      case "ready":
        return "primary";
      case "delivered":
        return "success";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton
            selected
            disabled
            disableRipple
            sx={{
              bgcolor: "blue",
              color: "#00266d",
              "& .MuiListItemIcon-root": { color: "#00266d" },
            }}
          >
            <ListItemIcon>
              <Inventory />
            </ListItemIcon>
            <ListItemText primary="Orders" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/admin/customers")}>
            <ListItemIcon sx={{ color: "#00266D" }}>
              <People />
            </ListItemIcon>
            <ListItemText primary="Customers" />
          </ListItemButton>
        </ListItem>
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#00266D",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
            Dashboard
          </Typography>
          <IconButton color="inherit" onClick={handleMenu}>
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: { width: drawerWidth },
        }}
      >
        {drawer}
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />

        <Box mb={3}>
          <InputBase
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              border: "1px solid #ccc",
              px: 2,
              py: 0.5,
              borderRadius: 1,
              width: "100%",
              backgroundColor: "#f9f9f9",
            }}
          />
        </Box>

        <Box display="flex" gap={2} mb={3}>
          {[
            { label: "Total Orders", value: totalOrders },
            { label: "Pending Orders", value: pendingOrders },
            { label: "In Progress", value: inProgressOrders },
            {
              label: "Total Revenue",
              value: currencyFormatter.format(totalRevenue),
            },
          ].map((card, i) => (
            <Paper
              key={i}
              sx={{
                p: 2,
                flex: 1,
                bgcolor: "#00266D",
                color: "#fff",
                borderRadius: 2,
              }}
            >
              <Typography>{card.label}</Typography>
              <Typography variant="h5" fontWeight="bold">
                {card.value}
              </Typography>
            </Paper>
          ))}
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#f1f1f1" }}>
                <TableCell>ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Services</TableCell>
                <TableCell>Pickup Date</TableCell>
                <TableCell>Pickup Time</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>

           <TableBody>
  {filteredOrders.map((order) => {
    const pickupDate = order.date || "N/A";
    const pickupTime = order.time
      ? new Date(`1970-01-01T${order.time}`).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "N/A";

    return (
      <React.Fragment key={order._id}>
        <TableRow>
          <TableCell>{order._id}</TableCell>
          <TableCell>
            {order.customerName || order.user?.name || "N/A"}
          </TableCell>
          <TableCell>
            {order?.orderData?.selectedServices?.length > 0
              ? order.orderData.selectedServices.map((s) => s.title).join(", ")
              : "N/A"}
          </TableCell>
          <TableCell>{pickupDate}</TableCell>
          <TableCell>{pickupTime}</TableCell>
          <TableCell>
            {order.geoLocation?.lat && order.geoLocation?.lng ? (
              <Link
                href={`https://www.google.com/maps?q=${order.geoLocation.lat},${order.geoLocation.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
              >
                View Location
              </Link>
            ) : (
              "N/A"
            )}
          </TableCell>
          <TableCell>
            {currencyFormatter.format(order.totalAmount || 0)}
          </TableCell>
         <TableCell>
  {order.totalAmount === 0 &&
  order.selectedDonations &&
  order.selectedDonations.length > 0 ? (
    <Typography
      variant="subtitle2"
      sx={{
        backgroundColor: "#e0f7fa",
        color: "#00796b",
        fontWeight: "bold",
        padding: "6px 12px",
        borderRadius: "6px",
        display: "inline-block",
      }}
    >
      Donation
    </Typography>
  ) : (
    <>
      <FormControl fullWidth>
        <Select
          value={order.status}
          onChange={(e) => updateOrderStatus(order._id, e.target.value)}
          fullWidth
        >
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="in-progress">In Progress</MenuItem>
          <MenuItem value="ready">Ready</MenuItem>
          <MenuItem value="delivered">Delivered</MenuItem>
          <MenuItem value="cancelled">Cancelled</MenuItem>
        </Select>
      </FormControl>
      <Box mt={1}>
        <Chip
          label={order.status}
          color={getStatusColor(order.status)}
          size="small"
        />
      </Box>
    </>
  )}
</TableCell>

          <TableCell>
            {order.createdAt
              ? new Date(order.createdAt).toLocaleDateString()
              : "N/A"}
          </TableCell>
        </TableRow>

        {/* Donation Info Row */}
        {order.selectedDonations &&
          order.selectedDonations.length > 0 && (
            <TableRow>
              <TableCell colSpan={9}>
                <Box
                  sx={{
                    backgroundColor: "#f9f9f9",
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    p: 2,
                    mt: 1,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    Donation Details
                  </Typography>
                  <ul style={{ marginTop: 8, marginLeft: 16 }}>
                    {order.selectedDonations.map((item, index) => (
                      <li key={index}>
                        {item} — Qty:{" "}
                        {order.donationQuantities?.[item] || 1}
                      </li>
                    ))}
                  </ul>
                  {order.donationNote && (
                    <Typography variant="body2" mt={1}>
                      <strong>Note:</strong> {order.donationNote}
                    </Typography>
                  )}
                </Box>
              </TableCell>
            </TableRow>
          )}
      </React.Fragment>
    );
  })}
</TableBody>

          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}
