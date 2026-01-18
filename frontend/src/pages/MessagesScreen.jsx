import React from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";

const MessagesScreen = () => {
  const navigate = useNavigate();

  const conversations = [
    {
      id: "conv-1",
      user: {
        id: "user-101",
        name: "Priya Sharma",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
      },
      lastMessage: "Is the Persian cat still available?",
      timestamp: "2 min ago",
      unread: 2,
      petName: "Persian Cat",
    },
    {
      id: "conv-2",
      user: {
        id: "user-102",
        name: "Amit Patel",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amit",
      },
      lastMessage: "When can I see the puppy?",
      timestamp: "1 hour ago",
      unread: 0,
      petName: "Labrador Puppy",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 px-4 py-6">
        <h1 className="text-2xl font-bold">Messages</h1>
      </div>

      {conversations.length > 0 ? (
        conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/chat/${c.user.id}`)}
            className="bg-white px-4 py-4 border-b cursor-pointer hover:bg-gray-50"
          >
            <div className="flex space-x-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={c.user.avatar} />
                <AvatarFallback>{c.user.name[0]}</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="font-semibold">{c.user.name}</h3>
                  {c.unread > 0 && (
                    <Badge className="bg-emerald-500 text-white">
                      {c.unread}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">{c.lastMessage}</p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-20">
          <MessageSquare className="mx-auto w-10 h-10 text-gray-300" />
          <p className="text-gray-500 mt-2">No messages yet</p>
        </div>
      )}
    </div>
  );
};

export default MessagesScreen;
