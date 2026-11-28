const countDown = num => {
    if(num <= 0) return;
    num--;
    countDown(num);
    console.log(num);
}

countDown(10);