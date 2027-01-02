export const dao = {
  "structural/dao": {
    title: "DAO (Data Access Object) Pattern",
    description: "Learn how to implement the DAO (Data Access Object) Pattern in Java.",
    sections: [
      {
        heading: "DAO Pattern Overview",
        text: `The DAO (Data Access Object) Pattern is a structural design pattern that provides an abstract interface to some type of database or other persistence mechanism. It separates the data access logic from the business logic, making the code more modular and easier to maintain.`,
      },
      {
        heading: "Usage",
        text: `The DAO Pattern is used to separate the persistence logic from the business logic. It allows you to change the underlying data storage without affecting the rest of the application.

When to use:
- When you want to abstract and encapsulate all access to the data source.
- When you want to decouple the business logic from the persistence layer.
- When you want to make the code more modular and easier to maintain.
        `,
      },
      {
        heading: "Diagram",
        image: "dao.png"
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the DAO Pattern in Java.`,
        code: `package connection;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class ConnectionWithDAO {
    public static void main(String[] args) {
        AlunoDAO alunoDAO = new AlunoDAO();

        alunoDAO.getAll().forEach(aluno -> System.out.println(aluno.getNome()));
    }
}

// Generic DAO
abstract class GenericDAO<Entity, Key> {
    protected Connection getConnection() throws Exception {
        return DriverManager.getConnection("jdbc:derby://localhost:1527/ESCOLA", "APP", null);
    }

    protected Statement getStatement() throws Exception {
        return getConnection().createStatement();
    }

    protected void closeStatement(Statement st) throws Exception {
        st.getConnection();
    }

    public abstract void add(Entity entity);

    public abstract void remove(Key key);

    public abstract void update(Entity entity);

    public abstract Entity get(Key key);

    public abstract List<Entity> getAll();
}

class Aluno {

    private String matricula;
    private String nome;
    private int ano;

    public Aluno(String matricula, String nome, int ano) {
        this.matricula = matricula;
        this.nome = nome;
        this.ano = ano;
    }

    public String getMatricula() {
        return matricula;
    }

    public void setMatricula(String matricula) {
        this.matricula = matricula;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getAno() {
        return ano;
    }

    public void setAno(int ano) {
        this.ano = ano;
    }
}

class AlunoDAO extends GenericDAO<Aluno, String> {

    @Override
    public void add(Aluno entity) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'add'");
    }

    @Override
    public void remove(String key) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'remove'");
    }

    @Override
    public void update(Aluno entity) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'update'");
    }

    @Override
    public Aluno get(String key) {
        Aluno aluno = null;

        try (PreparedStatement ps = getConnection().prepareStatement("SELECT * FROM ALUNO WHERE MATRICULA=?")) {
            ps.setString(1, key);
            ResultSet r1 = ps.executeQuery();

            if (r1.next()) {
                aluno = new Aluno(
                        r1.getString("MATRICULA"),
                        r1.getString("NOME"),
                        r1.getInt("ENTRADA"));
            }
        } catch (Exception e) {

        }

        return aluno;
    }

    @Override
    public List<Aluno> getAll() {
        List<Aluno> list = new ArrayList<>();

        String sql = "SELECT * FROM ALUNO";

        try (Connection conn = getConnection();
                Statement st = conn.createStatement();
                ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                list.add(new Aluno(
                        rs.getString("MATRICULA"),
                        rs.getString("NOME"),
                        rs.getInt("ENTRADA")));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }

}
        `,
      },
    ],
  },
};
