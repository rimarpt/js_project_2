 function add(a, b) {
            return a + b;   // এখানেই return ফাংশন ব্যবহার হয়েছে
        }//

        function calculate() {
            let n1 = Number(document.getElementById("num1").value);
            let n2 = Number(document.getElementById("num2").value);

            let finalResult = add(n1, n2);

            document.getElementById("result").innerText = 
                "Result: " + finalResult;
        }