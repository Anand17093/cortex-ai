// import mongoose from "mongoose";

//  const connectDB =async()=>{
// try {
//     await mongoose.connect(process.env.MONGODB_URL);
   
//     console.log(
//       "DB Connected"
//     );
    
// } catch (error) {
//     console.log("Db Error",error)
// }

// };

// export default connectDB

import mongoose from "mongoose";

const connectDB = async () => {
  console.log("MONGODB_URL =", process.env.MONGODB_URL);

  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("DB Connected");
  } catch (error) {
    console.log("Db Error", error);
  }
};

export default connectDB;