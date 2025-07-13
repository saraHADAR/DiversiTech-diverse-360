import { useEffect } from "react";
import { useAppDispatch } from "../../app/hooks";
import socket from "../../app/socket";
import forumMessageApi  from "./forumMessageApi"; // ודאי שהנתיב נכון
import { ForumMessage } from "./forumMessageTypes";

const ForumMessageSocket = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleMessageCreated = (newMessage: ForumMessage) => {
      dispatch(
        forumMessageApi.util.updateQueryData(
          "getAllForumMessagesByForumId",
          newMessage.forum_id, 
          (draft) => {
            draft.push(newMessage);
          }
        )
      );
    };

    socket.on("newMessage", handleMessageCreated);

    return () => {
      socket.off("newMessage", handleMessageCreated);
    };
  }, [dispatch]);

  return null;
};

export default ForumMessageSocket;
