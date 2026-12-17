(function(){
var API="https://small-biz-forms.chatteswork.workers.dev";
try{navigator.sendBeacon(API+"/hit",JSON.stringify({p:location.pathname,r:document.referrer?new URL(document.referrer).hostname:""}));}catch(e){}
var f=document.getElementById("lead");if(!f)return;
f.addEventListener("submit",function(e){e.preventDefault();
var m=document.getElementById("msg"),b=f.querySelector("button");b.disabled=true;m.textContent="Sending...";
fetch(API+"/lead",{method:"POST",headers:{"Accept":"application/json"},body:new FormData(f)})
.then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||"error");return j;});})
.then(function(){f.reset();m.textContent="Thank you. We got your request and will email you your AI Check.";b.disabled=false;})
.catch(function(){m.textContent="Sorry, that did not send. Please email contact@small-biz.tech instead.";b.disabled=false;});
});
})();
