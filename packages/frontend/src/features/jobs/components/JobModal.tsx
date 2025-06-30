// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
//   DialogClose,
// } from "@/components/ui/dialog"; // תלוי איך את מייבאת
// import JobWebsite from "./JobWebsite"; // זה הקומפוננטה שלך עם ניתוח קו"ח

type JobModalProps = {
  jobId: string;
  trigger: React.ReactNode;
};

const JobModal = ({ jobId, trigger }: JobModalProps) => {
  return (
    <></>
    // <Dialog>
    //   <DialogTrigger asChild>
    //     {trigger}
    //   </DialogTrigger>
    //   <DialogContent className="max-w-3xl">
    //     <DialogHeader>
    //       <DialogTitle>פרטי משרה</DialogTitle>
    //       <DialogDescription>
    //         כאן ניתן לראות את פרטי המשרה, להעלות קובץ קורות חיים ולנתח אותו עם AI.
    //       </DialogDescription>
    //     </DialogHeader>

    //     <JobWebsiteWrapper id={jobId} />

    //     <DialogClose className="mt-4 px-4 py-2 bg-gray-300 rounded">
    //       סגור
    //     </DialogClose>
    //   </DialogContent>
    // </Dialog>
  );
};

export default JobModal;

// // עוטף את JobWebsite בפרופס
// const JobWebsiteWrapper = ({ id }: { id: string }) => {
//   // את יכולה להעביר את ה־id כ־prop רגיל ל־JobWebsite אם צריך
//   return <JobWebsite jobId={id} />;
// };
