function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      {/* Heading with same centering & max-width as paragraph */}
      <h1
        style={{ maxWidth: "800px", margin: "0 auto 20px", fontSize: "3rem", fontWeight: "600", color: "#374151", lineHeight: "1.2" }}
      >
        Azure Secure Cloud Portal
      </h1>

     

      {/* Description paragraph */}
     <p className="my-6 sm:my-8 max-w-2xl mx-auto text-xl text-black">
  Azure Secure Cloud Portal is a cloud-based security demonstration platform designed 
  to showcase how modern applications securely manage sensitive data using Microsoft Azure services.</p>


      {/* Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3 className="my-8 text-2xl font-bold text-blue-900 text-center">🔐 Secure Secret Storage</h3>
          <p>
            Secrets such as API keys, connection strings, and credentials are securely stored inside Azure Key Vault.
            The system ensures that sensitive information is never hardcoded in the frontend or backend.
          </p>
        </div>

        <div style={styles.card}>
          <h3 className="my-9 text-2xl font-bold text-blue-900 text-center">⚡ Serverless Backend Integration</h3>
          <p>
            Azure Functions provide a scalable and cost-efficient serverless backend that retrieves secrets securely using Managed Identity.
          </p>
        </div>

        <div style={styles.card}>
          <h3 className="my-10 text-2xl font-bold text-blue-900 text-center">☁ Cloud-Native Application Design</h3>
          <p>
            The React frontend communicates only with the Azure Function API, ensuring proper separation of concerns and secure data flow.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "100px",
    marginTop: "80px",
    flexWrap: "wrap"
  },
  card: {
    width: "400px",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    background: "white"
  }
};

export default Home;
