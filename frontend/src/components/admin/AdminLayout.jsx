import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#1c2331",
          color: "white"
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;