import { Webhook } from "svix";
import User from "../models/UserModel";

const clerkWebhooks = async (req, res, next) => {
  try {
    const SIGNING_SECRET = process.env.CLERK_WEBHOOK_SIGNING_SECRET;
    if (!SIGNING_SECRET) {
      throw new Error(
        "Please add CLERK_WEBHOOK_SIGNING_SECRET from Clerk Dashboard to .env"
      );
    }
    // Get Svix headers from the request
    const headerPayload = req.headers;
    const svix_id = headerPayload["svix-id"];
    const svix_timestamp = headerPayload["svix-timestamp"];
    const svix_signature = headerPayload["svix-signature"];

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Error occured - no svix headers" });
    }

    // Get the body
    const payload = req.body;
    const body = payload.toString();
    const wh = new Webhook();

    const res = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    });

    const { data, type } = res;

    const userInfo = {
      email: data.email_addresses[0].email_address,
      username: data.first_name + data.last_name,
      picture: data.image_url,
      _id: data.id,
    };

    switch (type) {
      case "user.created": {
        await User.create({ ...userInfo });
      }
      case "user.deleted": {
        await User.findByIdAndDelete(userInfo._id);
      }
      case "user.updated": {
        await User.findByIdAndDelete(userInfo._id, userInfo);
      }
    }
  } catch (err) {
    console.log("ERROR : ", err);
  }
};

export default clerkWebhooks;
