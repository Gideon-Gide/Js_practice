let scope = "global scope";

const outerFunction = () => {
  let count = 0;
  const innerFunction = () => {
    count++;
    console.log(count);
  };
  return innerFunction;
};

const innerFunction = outerFunction();
//innerFunction();

//scope chaining

const first = () => {
  scope = "local scope";
  const second = () => {
    scope = "second scope";
    const third = () => {
      scope = "third scope";
      return scope;
    };
  return third();
  };
 return second();

};

console.log(first());
