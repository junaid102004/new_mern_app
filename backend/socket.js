let io;
const setIo = (socketIo) => {
  io = socketIo;
};
const getIo = () => io;

export { setIo, getIo };
