import { useParams } from "react-router-dom";

const TodoDetailPage = () => {
  //get local data
  const { todoId } = useParams(); // Url mathi value(id) get krva mate
  const todoapp = JSON.parse(localStorage.getItem("todoapp")) || [];
  const todoDetailData = todoapp.find(
    //todoapp mathi all item check krse jo match thy too array ma ape che
    (item) => item.id == todoId
  );

  console.log(todoId, todoDetailData, todoapp);
  return <div>todo detail page : {todoId}</div>;
};

export default TodoDetailPage;
