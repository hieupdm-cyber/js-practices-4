# 1. Tại sao em gắn sự kiện click lên thẻ ul thay vì từng nút Xóa? Event Delegation là gì?
Em sử dụng Event Delegation (ủy quyền sự kiện) để gắn một event listener vào phần tử cha (ul) thay vì gắn vào từng phần tử con.

Khi người dùng nhấn nút Xóa, sự kiện sẽ lan truyền từ phần tử con lên phần tử cha thông qua cơ chế Event Bubbling. Em sử dụng e.target để xác định phần tử được nhấn.

Ưu điểm:
- Giảm số lượng event listener.
- Không cần gắn lại sự kiện khi render lại giỏ hàng.
- Các phần tử được thêm động vào DOM vẫn được xử lý.
# 2. Tham số e (hoặc event) chứa những thông tin gì quan trọng?
e là đối tượng chứa thông tin về sự kiện vừa xảy ra.
Thuộc tính / Phương thức	Ý nghĩa
e.target	Phần tử nơi sự kiện bắt đầu
e.currentTarget	Phần tử được gắn event listener
e.type	Loại sự kiện, ví dụ click, keydown
e.key	Phím người dùng vừa nhấn
e.preventDefault()	Ngăn hành vi mặc định của trình duyệt
e.stopPropagation()	Ngăn sự kiện tiếp tục lan truyền
# 3. Làm sao em biết người dùng vừa bấm phím Enter hay Space?
Em sử dụng sự kiện keydown kết hợp với thuộc tính e.key để xác định phím người dùng vừa nhấn.
Phím	e.key	e.code
Enter	"Enter"	"Enter" (phím Enter chính)
Space	" "	"Space"
Trong dự án BurgerTech, em kiểm tra e.key === "Enter" để kích hoạt chức năng thanh toán nhanh.

Em ưu tiên sử dụng e.key thay vì e.keyCode vì keyCode đã bị deprecated (không còn được khuyến khích sử dụng).