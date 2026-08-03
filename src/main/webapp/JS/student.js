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


function addStudent() {

    let name = document.getElementById("studentName").value;

    if(name === "") {
        alert("학생 이름을 입력하세요.");
    }
    else {
        alert(name + " 학생 등록 완료");
    }

}