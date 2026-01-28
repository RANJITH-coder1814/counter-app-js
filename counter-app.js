<!DOCTYPE html>
<html>
<head>
    <title>Counter App</title>
</head>
<body>

<h2 id="count">0</h2>
<button onclick="increment()">+</button>
<button onclick="decrement()">-</button>

<script>
let count = 0;

function increment() {
    count++;
    document.getElementById("count").innerText = count;
}

function decrement() {
    count--;
    document.getElementById("count").innerText = count;
}
</script>

</body>
</html>
