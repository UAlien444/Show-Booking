import { Inngest } from "inngest";
import User from "../models/UserModel.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "show-booking" });

// Create Handlers

const syncUserCreation = inngest.createFunction(
  { id: "sync-user-with-clerk", triggers: [{ event: "clerk/user.created" }] },
  async ({ event }) => {
    const { last_name, email_addresses, first_name, id, image_url } =
      event.data;
    const userData = {
      username: first_name + "" + last_name,
      email: email_addresses[0].email_address,
      _id: id,
      picture: image_url,
    };
    const user = await User.create({ ...userData });
  }
);

const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-with-clerk", triggers: [{ event: "clerk/user.deleted" }] },
  async ({ event }) => {
    const { id } = event.data;

    const user = await User.findByIdAndDelete(id);
  }
);

const syncUserUpdation = inngest.createFunction(
  { id: "update-user-with-clerk", triggers: [{ event: "clerk/user.updated" }] },
  async ({ event }) => {
    const { last_name, email_addresses, first_name, id, image_url } =
      event.data;
    const userData = {
      username: first_name + "" + last_name,
      email: email_addresses[0].email_address,
      _id: id,
      picture: image_url,
    };
    const user = await User.findByIdAndUpdate(id, { ...userData });
  }
);

// Create an empty array where we'll export future Inngest functions
export const functions = [syncUserCreation, syncUserDeletion, syncUserUpdation];
