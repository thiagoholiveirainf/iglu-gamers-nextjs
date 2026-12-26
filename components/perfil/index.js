import BotaoSair from "../botaoSair";
import * as formStyles from "../formContato/index.module.css";
import * as styles from "./index.module.css";

export default function Perfil({ usuario }) {
    return (
        <section className={formStyles.container}>
            <h1>Meu perfil</h1>
            <div className={formStyles.divisoria}></div>

            <div className={styles.caixa}>
                <dl className={styles.dados}>
                    <dt>Nome</dt>
                    <dd>{usuario.nome}</dd>
                    <dt>E-mail</dt>
                    <dd>{usuario.email}</dd>
                    <dt>Leitor desde</dt>
                    <dd>{usuario.criadoEm}</dd>
                </dl>

                <BotaoSair className={formStyles.botao}/>
            </div>
        </section>
    );
}
