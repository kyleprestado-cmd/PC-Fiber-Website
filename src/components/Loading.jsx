import React from "react";
import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="w-full py-24 flex items-center justify-center text-brand-teal">
      <Loader2 size={40} className="animate-spin opacity-50" />
    </div>
  );
};

export default Loading;
