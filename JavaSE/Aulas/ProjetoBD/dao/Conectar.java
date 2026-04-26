package dao;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Conectar {
	static final String URL = "jdbc:mysql://localhost";
	
	public Conectar() {
		try {
			Connection conexao = DriverManager.getConnection(URL, "root", "");
			System.out.println("Conexão realizada com sucesso!");
			conexao.close();
		}
		catch(SQLException e) {
			System.out.println("Erro de conexão");
		}
	}
}