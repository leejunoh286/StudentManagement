function login() {
	let id = document.getElementById("userId").value;
	let pw = document.getElementById("userpw").value;
	
	if(id === "admin" && pw === "1234") {
		alert("로그인 성공");
	}
	else {
		alert("로그인 실패");
	}
}