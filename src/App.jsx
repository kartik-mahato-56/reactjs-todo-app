import { useEffect, useState } from "react";
import classes from "./styles.module.css";
import TodoItem from "./components/todo-item";
import TodoDetails from "./components/todo-details";
import { Skeleton } from "@mui/material";
function App() {
  const [loading, setLoading] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [todoDetails, setTodoDetails] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  // const [errorMsg, setErrorMsg] = useState("");

  async function fetListOfTodos() {
    try {
      setLoading(true);
      const apiResponse = await fetch("https://dummyjson.com/todos");
      const result = await apiResponse.json();
      console.log(result);
      if (result?.todos && result?.todos.length > 0) {
        setTodoList(result?.todos);
        setLoading(false);
        // setErrorMsg("");
      } else {
        setTodoList([]);
        setLoading(false);
        // setErrorMsg("");
      }
    } catch (error) {
      console.log(error);
      // setErrorMsg(error.message);
    }
  }
  async function fetchTodoDetails(getCurrentTodoId) {
    try {
      const apiResponse = await fetch(
        "https://dummyjson.com/todos/" + getCurrentTodoId
      );
      const details = await apiResponse.json();
      console.log(details);
      if (details) {
        setTodoDetails(details);
        setOpenDialog(true);
      } else {
        setTodoDetails(null);
        setOpenDialog(false);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetListOfTodos();
  }, []);

  if (loading)
    return <Skeleton variant="rectangular" width={650} height={650} />;
  return (
    <>
      <div className={classes.wrapper}>
        <h1 className={classes.headerTitle}>
          Simple To-Do App Using React JS and Material UI
        </h1>

        <div className={classes.todoListWrapper}>
          {todoList && todoList.length > 0
            ? todoList.map((todoItem) => (
                <TodoItem todo={todoItem} fetchTodoDetails={fetchTodoDetails} />
              ))
            : null}
        </div>
        <TodoDetails
          setOpenDialog={setOpenDialog}
          openDialog={openDialog}
          todoDetails={todoDetails}
          setTodoDetails={setTodoDetails}
        />
      </div>
    </>
  );
}

export default App;
