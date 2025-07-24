import { useEffect } from "react";
import { useAppDispatch } from "../../app/hooks";
import socket from "../../app/socket";
import forumMessageApi from "./forumMessageApi"; 
import forumApi from "../forum/fourmApi";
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
    const handleMessageUpdated = (updatedMessage: ForumMessage) => {
      dispatch(
        forumMessageApi.util.updateQueryData(
          "getAllForumMessagesByForumId",
          updatedMessage.forum_id,
          (draft) => {
            const index = draft.findIndex(m => m.id === updatedMessage.id);
            if (index !== -1) {
              Object.assign(draft[index], updatedMessage);
            }
          }
        )
      );
    };

    const handleMessageDeleted = ({ id, forum_id }: { id: string; forum_id: string }) => {
      dispatch(
        forumMessageApi.util.updateQueryData(
          "getAllForumMessagesByForumId",
          forum_id,
          (draft) => {
            //   return draft.filter(m => m.id !== id);
            // }
            const index = draft.findIndex(m => m.id === id);
            if (index !== -1) {
              draft.splice(index, 1);

            }
          }
        )
      );
    };

    socket.on("newMessage", handleMessageCreated);
    socket.on("messageUpdated", handleMessageUpdated);
    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.off("newMessage", handleMessageCreated);
      socket.off("messageUpdated", handleMessageUpdated);
      socket.off("messageDeleted", handleMessageDeleted);

    };
  }, [dispatch]);

  return null;
};

export default ForumMessageSocket;
