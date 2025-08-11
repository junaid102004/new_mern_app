// const asynchandler=(fn)=>(req,res,next)=>{
//     Promise.resolve(fn(req,res,next)).catch((error)=>{
//       res.send("error",error);
//     })
// }
// export default asynchandler;

const asynchandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asynchandler;
