import React, { Component } from "react";

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isEighthActive: false,
            isNinthActive: false
        };
    }

    toggleEighth = () => {
        this.setState((prevState) => ({
            isEighthActive: !prevState.isEighthActive
        }));
    };

    toggleNinth = () => {
        this.setState((prevState) => ({
            isNinthActive: !prevState.isNinthActive
        }));
    };

    render() {
        const { isEighthActive, isNinthActive } = this.state;

        return (
            <div className="bio-content">
                <p>Дата та місце народження: 24 вересня 2006 року, м. Суми</p>
                <p>Освіта: Сумська гімназія №1; НТУУ «КПІ ім. Ігоря Сікорського»</p>

                <p>Хобі:</p>
                <ul>
                    <li>Футбол</li>
                    <li>Риболовля</li>
                    <li
                        onClick={this.toggleEighth}
                        className={`clickable-item ${isEighthActive ? "active-first" : ""}`}
                    >
                        Більярд
                    </li>
                    <li
                        onClick={this.toggleNinth}
                        className={`clickable-item ${isNinthActive ? "active-second" : ""}`}
                    >
                        Настільний теніс
                    </li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li>«Інтерстеллар», 2014</li>
                    <li>«Гаррі Поттер і в'язень Азкабану», 2004</li>
                    <li>«Початок», 2010</li>
                    <li>«Матриця», 1999</li>
                    <li>«Дюна», 2021</li>
                </ol>

                <p>
                    Моє улюблене місто — Суми, адже це моє рідне місто, з яким пов'язані найтепліші спогади.
                    Суми — затишний обласний центр на північному сході України, розташований на берегах річки Псел.
                    Місто славиться своїми зеленими парками, старовинними храмами, Сумською альтанкою та спокійною,
                    привітною атмосферою.
                </p>
            </div>
        );
    }
}

export default Content;