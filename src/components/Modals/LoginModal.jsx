import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";

export default function LoginModal({ onClose }) {
  const { state, dispatch } = useStore();
  const [activeTab, setActiveTab] = useState("staff"); // 'staff' hoặc 'member'
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [notice, setNotice] = useState(null);

  // Xử lý đăng nhập Nhân viên / Ban Quản Trị
  const handleStaffLogin = (e) => {
    e.preventDefault();
    if (!username || !password) return;

    setNotice({
      type: "success",
      msg: `Đăng nhập thành công! Chào mừng Quản trị viên/Thu ngân [${username}] vào ca trực.`,
    });

    setTimeout(() => {
      onClose();
    }, 1500);
  };

  // Xử lý tra cứu / đăng nhập Khách hàng thành viên tích điểm
  const handleMemberLogin = (e) => {
    e.preventDefault();
    if (!memberPhone) return;

    dispatch({
      type: "SET_CUSTOMER",
      payload: {
        name: `Khách VIP (${memberPhone.slice(-4)})`,
        phone: memberPhone,
        rank: "Thân Thiết",
      },
    });

    setNotice({
      type: "success",
      msg: `Xác thực thành viên [${memberPhone}] thành công! Điểm tích lũy đã được áp dụng vào đơn hàng.`,
    });

    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        backdropFilter: "blur(3px)",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          padding: "28px",
          width: "420px",
          maxWidth: "92%",
          boxShadow: "0 12px 35px rgba(43, 24, 16, 0.3)",
          border: "1px solid #e7dfd5",
          boxSizing: "border-box",
        }}
      >
        {/* Tiêu đề & Nút đóng */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "18px",
              color: "#2b1810",
              fontWeight: "bold",
            }}
          >
            🔐 Đăng Nhập Hệ Thống & Thành Viên
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "18px",
              color: "#78716c",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            ✕
          </button>
        </div>

        {/* 2 Tab chuyển chế độ đăng nhập */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "20px",
            background: "#f5efe6",
            padding: "4px",
            borderRadius: "8px",
          }}
        >
          <button
            type="button"
            onClick={() => {
              setActiveTab("staff");
              setNotice(null);
            }}
            style={{
              flex: 1,
              padding: "8px 0",
              border: "none",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
              background: activeTab === "staff" ? "#854d0e" : "transparent",
              color: activeTab === "staff" ? "#ffffff" : "#57534e",
              transition: "all 0.2s",
            }}
          >
            👨‍💼 Ca Trực / Quản Trị
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("member");
              setNotice(null);
            }}
            style={{
              flex: 1,
              padding: "8px 0",
              border: "none",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "bold",
              cursor: "pointer",
              background: activeTab === "member" ? "#854d0e" : "transparent",
              color: activeTab === "member" ? "#ffffff" : "#57534e",
              transition: "all 0.2s",
            }}
          >
            🎁 Khách Hàng Tích Điểm
          </button>
        </div>

        {/* Thông báo kết quả */}
        {notice && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "13px",
              marginBottom: "16px",
              background: notice.type === "success" ? "#dcfce7" : "#fee2e2",
              color: notice.type === "success" ? "#166534" : "#991b1b",
              border: `1px solid ${notice.type === "success" ? "#bbf7d0" : "#fecaca"}`,
            }}
          >
            {notice.msg}
          </div>
        )}

        {/* Form 1: Nhân viên / Quản lý */}
        {activeTab === "staff" ? (
          <form onSubmit={handleStaffLogin}>
            <div style={{ marginBottom: "14px" }}>
              <label
                style={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  color: "#2b1810",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Tài khoản / Mã nhân viên:
              </label>
              <input
                type="text"
                placeholder="VD: tandu.nguyen hoặc qb_admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  boxSizing: "border-box",
                  outline: "none",
                  fontSize: "14px",
                }}
                required
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  color: "#2b1810",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Mật khẩu đăng nhập:
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  boxSizing: "border-box",
                  outline: "none",
                  fontSize: "14px",
                }}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "11px",
                borderRadius: "8px",
                border: "none",
                background: "#854d0e",
                color: "#ffffff",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(133, 77, 14, 0.3)",
              }}
            >
              Đăng Nhập Vào Ca
            </button>
          </form>
        ) : (
          /* Form 2: Khách hàng tích điểm */
          <form onSubmit={handleMemberLogin}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  color: "#2b1810",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Số điện thoại thành viên:
              </label>
              <input
                type="tel"
                placeholder="VD: 0912345678"
                value={memberPhone}
                onChange={(e) => setMemberPhone(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  boxSizing: "border-box",
                  outline: "none",
                  fontSize: "14px",
                }}
                required
              />
              <span
                style={{
                  fontSize: "12px",
                  color: "#78716c",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                Nhập số điện thoại để tra cứu cấp độ VIP & tự động tích điểm.
              </span>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "11px",
                borderRadius: "8px",
                border: "none",
                background: "#16a34a",
                color: "#ffffff",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(22, 163, 74, 0.3)",
              }}
            >
              Xác Nhận Thành Viên
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
