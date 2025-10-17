function fun1({a,b}) {
    return (
        <div>
            This is function 1 having a = {a} and b = {b}
        </div>
    );
}
// props = {a:10, b:"abc"}
function fun2(props) {
    return (
        <div>
            This is function 2 having a = {props.a} and b = {props.b}
        </div>
    );
}

export { fun1, fun2};