const element=React.createElement('h1',{id:"first",className:"Rahul",style:{backgroundColor:"blue",color:"black",fontSize:"30px"}},'Hello world from React');
const element2=React.createElement('h2',{id:"second",className:"Rahul",style:{backgroundColor:"yellow",color:"white",fontSize:"30px"}},'Maja a raha hai');
const div1=React.createElement('div',{},[element,element2]);
// ReactDom.render(element,document.getElementById('root'));
const root=ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// root.render(element2);
root.render(div1);``