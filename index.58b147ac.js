var e=document.getElementById("largeImg"),t=document.getElementById("thumbs");t.addEventListener("click",function(a){a.preventDefault();var c=a.target.closest("a");if(c){var r=c.href;e.src=r;var s=t.querySelector(".active");s&&s.classList.remove("active"),c.classList.add("active")}});
//# sourceMappingURL=index.58b147ac.js.map
