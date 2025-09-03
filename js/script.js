 var btn = document.getElementById("copyBtn");
  var msg = document.getElementById("copiedMsg");

  btn.onclick = function () {
    
    msg.style.display = "inline";
  };

  document.addEventListener("click", function (event) {
   
    if (event.target !== btn) {
      msg.style.display = "none";
    }
  });




  var btn3 = document.getElementById("copyBtn3");
  var msg3 = document.getElementById("copiedMsg3");

  btn3.onclick = function () {
    
    msg3.style.display = "inline";
  };

  document.addEventListener("click", function (event) {
   
    if (event.target !== btn3) {
      msg3.style.display = "none";
    }
  });




  var btn2 = document.getElementById("copyBtn2");
  var msg2 = document.getElementById("copiedMsg2");

  btn2.onclick = function () {
    
    msg2.style.display = "inline";
  };

  document.addEventListener("click", function (event) {
   
    if (event.target !== btn2) {
      msg2.style.display = "none";
    }
  });