import { Trash2, SquarePen } from "lucide-react";
const TodoListItem = ({ title, deleteHandler, editHandler }) => {
  return (
    <>
      <div className="flex justify-between border border-blue-300 w-[450px] h-10 rounded-lg pl-3 items-center">
        <p>{title}</p>
        <div className="flex gap-4 p-2">
          <SquarePen
            size={15}
            className="cursor-pointer"
            onClick={editHandler}
          />
          <Trash2
            size={15}
            color="red"
            className="cursor-pointer"
            onClick={deleteHandler}
          />
        </div>
      </div>
    </>
  );
};
export default TodoListItem;
