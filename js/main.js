fetch('components/navbar.html')
  .then(res => res.text())
  .then(data => {
    const navbar = document.getElementById("navbar");
    if(navbar){
      navbar.innerHTML = data;
    }else{
      console.log(Error);
      
    }
  });
