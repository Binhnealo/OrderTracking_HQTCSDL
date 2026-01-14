    import { useState } from "react";
    import SkeletonLoading from "./SkeletonLoading";

    function OrderTracking() {
    const [inputCode, setInputCode] = useState("");
    const [order, setOrder] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!inputCode) return;

        setLoading(true);
        setError("");
        setOrder(null);

        try {
        const response = await fetch(
            `http://localhost:3001/api/tracking/${inputCode}`
        );

        if (!response.ok) {
            throw new Error("Không tìm thấy đơn hàng hoặc lỗi hệ thống");
        }

        const data = await response.json();
        setOrder(data);
        } catch (err) {
        setError(err.message);
        } finally {
        setLoading(false);
        }
    };
    const getStatusColor = (status) => {
            switch (status) {
                case 'Đang xử lý':
                    return 'text-yellow-500';
                case 'Đang giao hàng':
                    return 'text-blue-500';
                case 'Giao thành công':
                    return 'text-green-500';
                default:
                    return 'text-red-500';
            }
        }
console.log(order?.TrangThai)
    return (
        

        <div className="p-12 font-sans  text-center">
        <h1 className="pb-4">Tra cứu đơn hàng</h1>

        <div className="flex gap-2.5 mb-5">
            <input
            type="text"
            placeholder="Nhập mã đơn hàng (VD: DH99999)"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            className="border border-gray-300 rounded-xs p-2.5 w-80 text-lg"
            />
            <button onClick={handleSearch} className="py-2.5 px-5 cursor-pointer border border-gray-300">
            {loading ? "Đang tìm..." : "Tra cứu"}
            </button>
        </div>

        {error && <p className="text-red-600">{error}</p>}


        {loading ? (
            <SkeletonLoading />
        ) : (
            order && (
            <div className="border border-gray-300 p-5 rounded-xs max-w-md mx-auto flex flex-col gap-1.5 text-left">
                <h3>Kết quả tra cứu:</h3>
                <p>
                <strong>Mã VĐ:</strong> {order.MaVanDon}
                </p>
                <p>
                <strong>Khách hàng:</strong> {order.TenKhachHang}
                </p>
                <p>
                <strong>Ngày đặt:</strong> {order.NgayDat}
                </p>
                <p>
                <strong>Tổng tiền:</strong>{" "}
                {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                }).format(order.TongTien)}
                </p>
                <p>
                <strong>Trạng thái:</strong>{" "}
                <span className={`font-bold ${getStatusColor(order.TrangThai)}`}>
                    {order.TrangThai}
                </span>
                </p>
            </div>
            )
        )}
        </div>
    );
    }

    export default OrderTracking;
