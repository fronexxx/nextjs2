import styles from "./page.module.css";
import Form from "next/form";

export default function Home() {
  return (
      <div className={styles.page}>
        {/*<form action='/submit'>*/}
        {/*  <input type="text" name={'name'}/>*/}
        {/*  <button>send</button>*/}
        {/*</form>*/}

        <Form action={'/submit'}>
          <input type="text" name={'name'}/>
          <button>send</button>
        </Form>
      </div>
  );
}
