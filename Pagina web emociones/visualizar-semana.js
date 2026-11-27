// [cx, cy, r, emoción, hex, día, hora, intensidad, otras emociones del mismo registro]
const B = [[1592.0, 495.9, 95.3, "Agotamiento", "#686868", "Viernes", "20:30", 4, []], [1851.2, 1118.8, 95.3, "Emoción", "#F6A6CA", "Sábado", "09:00", 4, ["Entusiasmo"]], [1872.6, 1110.2, 66.6, "Entusiasmo", "#FFB347", "Sábado", "09:00", 3, ["Emoción"]], [1773.1, 1069.5, 66.6, "Confusión", "#B49ACB", "Sábado", "12:00", 3, ["Incertidumbre"]], [1900.9, 948.9, 40.2, "Incertidumbre", "#9A85C7", "Sábado", "12:00", 2, ["Confusión"]], [1869.1, 742.3, 66.6, "Felicidad", "#FFD84D", "Sábado", "16:00", 3, ["Preocupación"]], [1890.5, 733.7, 66.6, "Preocupación", "#D88B48", "Sábado", "16:00", 3, ["Felicidad"]], [1850.3, 634.7, 95.3, "Felicidad", "#FFD84D", "Sábado", "18:00", 4, ["Alivio"]], [1871.7, 626.1, 95.3, "Alivio", "#80CDB5", "Sábado", "18:00", 4, ["Felicidad"]], [1888.4, 522.8, 95.3, "Felicidad", "#FFD84D", "Sábado", "20:00", 4, []], [2154.3, 1011.3, 95.3, "Relajación", "#B8E6D0", "Domingo", "11:00", 4, ["Libertad"]], [2175.6, 1002.6, 66.6, "Libertad", "#7CC9E8", "Domingo", "11:00", 3, ["Relajación"]], [2189.1, 845.6, 66.6, "Motivación", "#FFAD42", "Domingo", "14:00", 3, []], [2166.9, 630.4, 66.6, "Felicidad", "#FFD84D", "Domingo", "18:00", 3, []], [652.0, 1065.0, 66.6, "Bienestar", "#A8D98D", "Martes", "10:00", 3, ["Motivación"]], [673.3, 1056.4, 40.2, "Motivación", "#FFAD42", "Martes", "10:00", 2, ["Bienestar"]], [687.2, 684.2, 66.6, "Felicidad", "#FFD84D", "Martes", "17:00", 3, []], [644.3, 576.6, 40.2, "Tranquilidad", "#9BD8C0", "Martes", "19:00", 2, []], [629.0, 423.8, 125.8, "Diversión", "#FF8C69", "Martes", "22:00", 5, ["Alegría", "Gratitud"]], [543.9, 527.3, 95.3, "Alegría", "#FFC857", "Martes", "22:00", 4, ["Diversión", "Gratitud"]], [671.7, 406.6, 66.6, "Gratitud", "#F4A7C5", "Martes", "22:00", 3, ["Diversión", "Alegría"]], [969.5, 1011.3, 66.6, "Mal humor", "#A94E59", "Miércoles", "11:00", 3, ["Preocupación"]], [990.9, 1002.6, 40.2, "Preocupación", "#D88B48", "Miércoles", "11:00", 2, ["Mal humor"]], [999.8, 791.8, 40.2, "Bienestar", "#A8D98D", "Miércoles", "15:00", 2, []], [966.5, 580.9, 95.3, "Entusiasmo", "#FFB347", "Miércoles", "19:00", 4, ["Satisfacción"]], [987.8, 572.3, 125.8, "Satisfacción", "#C5D86D", "Miércoles", "19:00", 5, ["Entusiasmo"]], [1271.3, 1006.9, 66.6, "Mal humor", "#A94E59", "Jueves", "11:00", 3, []], [1306.7, 791.8, 66.6, "Frustración", "#E06C75", "Jueves", "15:00", 3, []], [1239.3, 688.5, 66.6, "Felicidad", "#FFD84D", "Jueves", "17:00", 3, ["Tranquilidad"]], [1260.6, 679.9, 95.3, "Tranquilidad", "#9BD8C0", "Jueves", "17:00", 4, ["Felicidad"]], [1674.9, 665.9, 95.3, "Felicidad", "#FFD84D", "Viernes", "17:30", 4, ["Frustración", "Cansancio"]], [1696.2, 657.3, 66.6, "Frustración", "#E06C75", "Viernes", "17:30", 3, ["Felicidad", "Cansancio"]], [1717.6, 648.7, 66.6, "Cansancio", "#A5A5A5", "Viernes", "17:30", 3, ["Felicidad", "Frustración"]], [1650.8, 607.8, 66.6, "Relajación", "#B8E6D0", "Viernes", "18:30", 3, ["Confianza"]], [1672.2, 599.2, 66.6, "Confianza", "#6CA6D9", "Viernes", "18:30", 3, ["Relajación"]], [1652.6, 576.6, 95.3, "Felicidad", "#FFD84D", "Viernes", "19:00", 4, []], [1651.0, 522.8, 66.6, "Cansancio", "#A5A5A5", "Viernes", "20:00", 3, []], [1652.0, 419.5, 40.2, "Nerviosismo", "#E7A0A0", "Viernes", "22:00", 2, ["Felicidad"]], [1673.4, 410.9, 66.6, "Felicidad", "#FFD84D", "Viernes", "22:00", 3, ["Nerviosismo"]], [1998.8, 1482.1, 125.8, "Felicidad", "#FFD84D", "Sábado", "02:10", 5, []], [1949.4, 1118.8, 66.6, "Calma", "#A4C8D8", "Sábado", "09:00", 3, ["Tranquilidad"]], [1970.7, 1110.2, 40.2, "Tranquilidad", "#9BD8C0", "Sábado", "09:00", 2, ["Calma"]], [1963.2, 1042.5, 95.3, "Plenitud", "#75C9A5", "Sábado", "10:30", 4, ["Cansancio", "Felicidad"]], [1984.5, 1033.8, 40.2, "Cansancio", "#A5A5A5", "Sábado", "10:30", 2, ["Plenitud", "Felicidad"]], [2005.9, 1025.2, 66.6, "Felicidad", "#FFD84D", "Sábado", "10:30", 3, ["Plenitud", "Cansancio"]], [1977.3, 1011.3, 95.3, "Estrés", "#E85D5D", "Sábado", "11:00", 4, ["Cansancio"]], [1998.7, 1002.6, 66.6, "Cansancio", "#A5A5A5", "Sábado", "11:00", 3, ["Estrés"]], [1971.8, 908.3, 66.6, "Estrés", "#E85D5D", "Sábado", "12:50", 3, []], [1971.8, 876.8, 66.6, "Cansancio", "#A5A5A5", "Sábado", "13:30", 3, ["Tranquilidad"]], [1993.1, 868.2, 40.2, "Tranquilidad", "#9BD8C0", "Sábado", "13:30", 2, ["Cansancio"]], [1942.2, 796.1, 66.6, "Tranquilidad", "#9BD8C0", "Sábado", "15:00", 3, ["Felicidad"]], [1963.5, 787.5, 40.2, "Felicidad", "#FFD84D", "Sábado", "15:00", 2, ["Tranquilidad"]], [1942.0, 715.4, 95.3, "Odio", "#762C42", "Sábado", "16:30", 4, ["Enojo"]], [1963.3, 706.8, 66.6, "Enojo", "#C93636", "Sábado", "16:30", 3, ["Odio"]], [1950.9, 607.8, 95.3, "Enojo", "#C93636", "Sábado", "18:30", 4, ["Confusión"]], [1865.9, 711.3, 66.6, "Confusión", "#B49ACB", "Sábado", "18:30", 3, ["Enojo"]], [1990.6, 513.9, 66.6, "Motivación", "#FFAD42", "Sábado", "20:10", 3, []], [1964.4, 338.8, 95.3, "Cansancio", "#A5A5A5", "Sábado", "23:30", 4, ["Orgullo"]], [1985.8, 330.2, 66.6, "Orgullo", "#D9A441", "Sábado", "23:30", 3, ["Cansancio"]], [2262.7, 1603.0, 40.2, "Felicidad", "#FFD84D", "Domingo", "00:00", 2, ["Tranquilidad"]], [2284.1, 1594.4, 66.6, "Tranquilidad", "#9BD8C0", "Domingo", "00:00", 3, ["Felicidad"]], [2279.3, 1065.0, 95.3, "Plenitud", "#75C9A5", "Domingo", "10:00", 4, ["Felicidad"]], [2300.6, 1056.4, 66.6, "Felicidad", "#FFD84D", "Domingo", "10:00", 3, ["Plenitud"]], [2271.2, 957.5, 95.3, "Cansancio", "#A5A5A5", "Domingo", "12:00", 4, ["Felicidad"]], [2292.6, 948.9, 40.2, "Felicidad", "#FFD84D", "Domingo", "12:00", 2, ["Cansancio"]], [2261.8, 903.7, 95.3, "Felicidad", "#FFD84D", "Domingo", "13:00", 4, ["Emoción"]], [2283.2, 895.1, 66.6, "Emoción", "#F6A6CA", "Domingo", "13:00", 3, ["Felicidad"]], [2302.7, 818.7, 66.6, "Enojo", "#C93636", "Domingo", "14:30", 3, []], [2296.9, 706.6, 125.8, "Felicidad", "#FFD84D", "Domingo", "16:35", 5, []], [2258.4, 665.2, 66.6, "Tranquilidad", "#9BD8C0", "Domingo", "17:26", 3, ["Felicidad"]], [2279.8, 656.6, 66.6, "Felicidad", "#FFD84D", "Domingo", "17:26", 3, ["Tranquilidad"]], [2172.2, 657.1, 66.6, "Decepción", "#7C7199", "Domingo", "19:40", 3, ["Agotamiento"]], [2300.0, 536.4, 95.3, "Agotamiento", "#686868", "Domingo", "19:40", 4, ["Decepción"]], [2169.2, 585.4, 66.6, "Miedo", "#51436D", "Domingo", "21:00", 3, ["Incertidumbre"]], [2297.0, 464.7, 95.3, "Incertidumbre", "#9A85C7", "Domingo", "21:00", 4, ["Miedo"]], [2296.9, 401.6, 125.8, "Éxtasis", "#E879B9", "Domingo", "22:20", 5, ["Felicidad"]], [2318.3, 393.0, 125.8, "Felicidad", "#FFD84D", "Domingo", "22:20", 5, ["Éxtasis"]], [2288.1, 365.7, 66.6, "Cansancio", "#A5A5A5", "Domingo", "23:00", 3, ["Felicidad"]], [2309.4, 357.1, 40.2, "Felicidad", "#FFD84D", "Domingo", "23:00", 2, ["Cansancio"]], [430.0, 1065.0, 66.6, "Descanso", "#C4E1E8", "Lunes", "10:00", 3, ["Sueño"]], [344.9, 1168.5, 40.2, "Sueño", "#A6A0CC", "Lunes", "10:00", 2, ["Descanso"]], [482.9, 953.2, 66.6, "Felicidad", "#FFD84D", "Lunes", "12:00", 3, []], [430.3, 827.6, 66.6, "Estrés", "#E85D5D", "Lunes", "14:20", 3, []], [448.6, 747.0, 40.2, "Felicidad", "#FFD84D", "Lunes", "15:50", 2, []], [469.3, 657.3, 40.2, "Tranquilidad", "#9BD8C0", "Lunes", "17:30", 2, []], [421.7, 592.6, 95.3, "Felicidad", "#FFD84D", "Lunes", "18:47", 4, []], [452.9, 469.0, 66.6, "Aburrimiento", "#B5B0A6", "Lunes", "21:00", 3, []], [730.7, 1535.9, 125.8, "Cansancio", "#A5A5A5", "Martes", "01:10", 5, []], [747.7, 1338.3, 95.3, "Ansiedad", "#E58A9B", "Martes", "05:00", 4, ["Cansancio"]], [769.1, 1329.7, 95.3, "Cansancio", "#A5A5A5", "Martes", "05:00", 4, ["Ansiedad"]], [774.9, 1266.9, 66.6, "Tranquilidad", "#9BD8C0", "Martes", "06:10", 3, []], [752.6, 957.5, 66.6, "Descanso", "#C4E1E8", "Martes", "12:00", 3, ["Tranquilidad"]], [773.9, 948.9, 40.2, "Tranquilidad", "#9BD8C0", "Martes", "12:00", 2, ["Descanso"]], [771.0, 885.7, 66.6, "Felicidad", "#FFD84D", "Martes", "13:20", 3, ["Calma"]], [792.4, 877.1, 40.2, "Calma", "#A4C8D8", "Martes", "13:20", 2, ["Felicidad"]], [736.8, 796.1, 66.6, "Nerviosismo", "#E7A0A0", "Martes", "15:00", 3, ["Pánico"]], [758.1, 787.5, 95.3, "Pánico", "#8F2438", "Martes", "15:00", 4, ["Nerviosismo"]], [760.0, 742.3, 125.8, "Relajación", "#B8E6D0", "Martes", "16:00", 5, ["Felicidad"]], [781.4, 733.7, 95.3, "Felicidad", "#FFD84D", "Martes", "16:00", 4, ["Relajación"]], [764.6, 639.4, 66.6, "Aburrimiento", "#B5B0A6", "Martes", "17:50", 3, []], [753.0, 589.9, 95.3, "Felicidad", "#FFD84D", "Martes", "18:50", 4, ["Relajación"]], [774.4, 581.3, 66.6, "Relajación", "#B8E6D0", "Martes", "18:50", 3, ["Felicidad"]], [745.4, 473.3, 95.3, "Estrés", "#E85D5D", "Martes", "21:00", 4, ["Hartazgo"]], [766.8, 464.7, 95.3, "Hartazgo", "#B85C38", "Martes", "21:00", 4, ["Estrés"]], [1074.1, 1387.8, 95.3, "Cansancio", "#A5A5A5", "Miércoles", "04:00", 4, ["Hartazgo"]], [1095.4, 1379.2, 66.6, "Hartazgo", "#B85C38", "Miércoles", "04:00", 3, ["Cansancio"]], [1091.1, 1060.7, 66.6, "Tranquilidad", "#9BD8C0", "Miércoles", "10:00", 3, []], [1051.7, 993.3, 95.3, "Tranquilidad", "#9BD8C0", "Miércoles", "11:20", 4, ["Felicidad"]], [1073.1, 984.7, 66.6, "Felicidad", "#FFD84D", "Miércoles", "11:20", 3, ["Tranquilidad"]], [1063.3, 903.7, 66.6, "Tranquilidad", "#9BD8C0", "Miércoles", "13:00", 3, ["Felicidad"]], [1084.7, 895.1, 40.2, "Felicidad", "#FFD84D", "Miércoles", "13:00", 2, ["Tranquilidad"]], [1015.8, 746.6, 66.6, "Estrés", "#E85D5D", "Miércoles", "16:00", 3, ["Cansancio", "Felicidad"]], [1037.2, 738.0, 40.2, "Cansancio", "#A5A5A5", "Miércoles", "16:00", 2, ["Estrés", "Felicidad"]], [1058.5, 729.4, 66.6, "Felicidad", "#FFD84D", "Miércoles", "16:00", 3, ["Estrés", "Cansancio"]], [1076.3, 585.6, 125.8, "Felicidad", "#FFD84D", "Miércoles", "18:50", 5, []], [1051.6, 531.4, 17.0, "Tranquilidad", "#9BD8C0", "Miércoles", "20:00", 1, ["Estrés", "Enojo"]], [1073.0, 522.8, 95.3, "Estrés", "#E85D5D", "Miércoles", "20:00", 4, ["Tranquilidad", "Enojo"]], [1094.3, 514.2, 66.6, "Enojo", "#C93636", "Miércoles", "20:00", 3, ["Tranquilidad", "Estrés"]], [1083.4, 406.1, 95.3, "Felicidad", "#FFD84D", "Miércoles", "22:15", 4, ["Tranquilidad"]], [1104.8, 397.5, 66.6, "Tranquilidad", "#9BD8C0", "Miércoles", "22:15", 3, ["Felicidad"]], [1073.0, 388.2, 66.6, "Pensativo", "#8B9BB4", "Miércoles", "22:35", 3, ["Cansancio"]], [1094.3, 379.6, 40.2, "Cansancio", "#A5A5A5", "Miércoles", "22:35", 2, ["Pensativo"]], [1345.3, 1603.0, 95.3, "Cansancio", "#A5A5A5", "Jueves", "00:00", 4, ["Enojo"]], [1366.7, 1594.4, 66.6, "Enojo", "#C93636", "Jueves", "00:00", 3, ["Cansancio"]], [1351.5, 1576.1, 40.2, "Mejoría", "#A6D6A8", "Jueves", "00:30", 2, ["Automatismo"]], [1372.9, 1567.5, 66.6, "Automatismo", "#929292", "Jueves", "00:30", 3, ["Mejoría"]], [1368.8, 957.5, 66.6, "Cansancio", "#A5A5A5", "Jueves", "12:00", 3, ["Desorientación"]], [1283.7, 1060.9, 40.2, "Desorientación", "#9C9CBA", "Jueves", "12:00", 2, ["Cansancio"]], [1318.7, 800.4, 95.3, "Relajación", "#B8E6D0", "Jueves", "15:00", 4, ["Felicidad", "Contento"]], [1340.0, 791.8, 66.6, "Felicidad", "#FFD84D", "Jueves", "15:00", 3, ["Relajación", "Contento"]], [1361.4, 783.2, 40.2, "Contento", "#F5D76E", "Jueves", "15:00", 2, ["Relajación", "Felicidad"]], [1345.5, 612.1, 66.6, "Cansancio", "#A5A5A5", "Jueves", "18:30", 3, ["Motivación", "Apuro"]], [1366.8, 603.5, 66.6, "Motivación", "#FFAD42", "Jueves", "18:30", 3, ["Cansancio", "Apuro"]], [1388.2, 594.9, 40.2, "Apuro", "#E6A15C", "Jueves", "18:30", 2, ["Cansancio", "Motivación"]], [1338.2, 563.0, 66.6, "Contento", "#F5D76E", "Jueves", "19:20", 3, ["Tranquilidad"]], [1359.6, 554.4, 40.2, "Tranquilidad", "#9BD8C0", "Jueves", "19:20", 2, ["Contento"]], [1345.8, 397.3, 125.8, "Felicidad", "#FFD84D", "Jueves", "22:20", 5, []], [1728.3, 805.0, 95.3, "Felicidad", "#FFD84D", "Viernes", "14:50", 4, ["Apuro"]], [1749.7, 796.4, 40.2, "Apuro", "#E6A15C", "Viernes", "14:50", 2, ["Felicidad"]], [1771.6, 580.9, 66.6, "Preocupación", "#D88B48", "Viernes", "19:00", 3, ["Impaciencia"]], [1793.0, 572.3, 40.2, "Impaciencia", "#F07845", "Viernes", "19:00", 2, ["Preocupación"]], [1721.9, 329.7, 66.6, "Tristeza", "#6486C4", "Viernes", "23:45", 3, ["Soledad", "Decepción"]], [1636.9, 433.2, 95.3, "Soledad", "#727FA5", "Viernes", "23:45", 4, ["Tristeza", "Decepción"]], [1658.2, 424.5, 95.3, "Decepción", "#7C7199", "Viernes", "23:45", 4, ["Tristeza", "Soledad"]], [2053.8, 1016.6, 95.3, "Tristeza", "#6486C4", "Sábado", "10:54", 4, ["Desánimo"]], [2075.1, 1008.0, 66.6, "Desánimo", "#8493B0", "Sábado", "10:54", 3, ["Tristeza"]], [1976.7, 814.0, 95.3, "Soledad", "#727FA5", "Sábado", "16:45", 4, ["Tristeza"]], [2104.5, 693.3, 66.6, "Tristeza", "#6486C4", "Sábado", "16:45", 3, ["Soledad"]], [2362.5, 1118.8, 66.6, "Tranquilidad", "#9BD8C0", "Domingo", "09:00", 3, ["Paz"]], [2383.9, 1110.2, 40.2, "Paz", "#B5DDE8", "Domingo", "09:00", 2, ["Tranquilidad"]], [2262.2, 866.9, 95.3, "Alegría", "#FFC857", "Domingo", "15:46", 4, ["Tranquilidad"]], [2390.0, 746.2, 66.6, "Tranquilidad", "#9BD8C0", "Domingo", "15:46", 3, ["Alegría"]], [2282.6, 617.7, 66.6, "Decepción", "#7C7199", "Domingo", "20:24", 3, ["Sensibilidad"]], [2410.4, 497.0, 40.2, "Sensibilidad", "#DDA6B5", "Domingo", "20:24", 2, ["Decepción"]], [556.7, 802.4, 66.6, "Tranquilidad", "#9BD8C0", "Lunes", "14:53", 3, ["Reconfortamiento"]], [578.1, 793.8, 95.3, "Reconfortamiento", "#D8B5E8", "Lunes", "14:53", 4, ["Tranquilidad"]], [521.0, 493.1, 95.3, "Felicidad", "#FFD84D", "Lunes", "20:38", 4, ["Diversión"]], [542.3, 484.4, 125.8, "Diversión", "#FF8C69", "Lunes", "20:38", 5, ["Felicidad"]], [831.1, 853.5, 66.6, "Tristeza", "#6486C4", "Martes", "13:56", 3, ["Tranquilidad"]], [852.4, 844.9, 40.2, "Tranquilidad", "#9BD8C0", "Martes", "13:56", 2, ["Tristeza"]], [863.1, 694.8, 95.3, "Cansancio", "#A5A5A5", "Martes", "16:53", 4, ["Desánimo"]], [884.5, 686.2, 66.6, "Desánimo", "#8493B0", "Martes", "16:53", 3, ["Cansancio"]], [867.6, 651.7, 66.6, "Neutralidad", "#D2D2D2", "Martes", "17:41", 3, ["Tranquilidad"]], [889.0, 643.1, 40.2, "Tranquilidad", "#9BD8C0", "Martes", "17:41", 2, ["Neutralidad"]], [818.4, 544.2, 95.3, "Conmoción", "#A66E9B", "Martes", "19:41", 4, ["Emoción"]], [839.7, 535.5, 66.6, "Emoción", "#F6A6CA", "Martes", "19:41", 3, ["Conmoción"]], [830.6, 484.3, 66.6, "Tristeza", "#6486C4", "Martes", "20:43", 3, []], [1128.6, 625.7, 40.2, "Tranquilidad", "#9BD8C0", "Miércoles", "18:10", 2, ["Concentración"]], [1149.9, 617.1, 95.3, "Concentración", "#648F91", "Miércoles", "18:10", 4, ["Tranquilidad"]], [1143.9, 571.9, 125.8, "Emoción", "#F6A6CA", "Miércoles", "19:10", 5, ["Alegría"]], [1058.9, 675.4, 95.3, "Alegría", "#FFC857", "Miércoles", "19:10", 4, ["Emoción"]], [1150.3, 439.3, 95.3, "Felicidad", "#FFD84D", "Miércoles", "21:38", 4, ["Satisfacción"]], [1171.7, 430.7, 66.6, "Satisfacción", "#C5D86D", "Miércoles", "21:38", 3, ["Felicidad"]], [1430.5, 872.5, 40.2, "Cansancio", "#A5A5A5", "Jueves", "13:30", 2, []], [1455.8, 809.7, 66.6, "Alivio", "#80CDB5", "Jueves", "14:40", 3, []], [1442.1, 733.3, 95.3, "Felicidad", "#FFD84D", "Jueves", "16:10", 4, ["Diversión"]], [1463.4, 724.7, 66.6, "Diversión", "#FF8C69", "Jueves", "16:10", 3, ["Felicidad"]], [1443.4, 344.9, 66.6, "Tristeza", "#6486C4", "Jueves", "23:28", 3, ["Alivio", "Gratitud"]], [1464.8, 336.3, 40.2, "Alivio", "#80CDB5", "Jueves", "23:28", 2, ["Tristeza", "Gratitud"]], [1486.1, 327.7, 66.6, "Gratitud", "#F4A7C5", "Jueves", "23:28", 3, ["Tristeza", "Alivio"]]];
const svg = document.getElementById('chart'), stage = document.getElementById('stage'), tip = document.getElementById('tip');
const rings = document.getElementById('rings'), NS = 'http://www.w3.org/2000/svg';
const q = s => tip.querySelector(s);
let pinned = null, shown = null;
const TOL = 26;

function toSvg(e) {
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
function hit(p) {
  let best = null, bestR = Infinity;
  for (const b of B) {
    const d = Math.hypot(p.x - b[0], p.y - b[1]);
    if (d <= b[2] && b[2] < bestR) { best = b; bestR = b[2]; }   // la más pequeña queda al frente
  }
  if (best) return best;
  let near = null, nd = TOL;
  for (const b of B) {
    const d = Math.hypot(p.x - b[0], p.y - b[1]) - b[2];
    if (d < nd) { nd = d; near = b; }
  }
  return near;
}
function ring(b, cls, extra = 0) {
  const c = document.createElementNS(NS, 'circle');
  c.setAttribute('class', 'ring ' + cls);
  c.setAttribute('cx', b[0]); c.setAttribute('cy', b[1]); c.setAttribute('r', b[2] + extra);
  rings.appendChild(c);
}
function show(b, e) {
  if (!b) return hide();
  if (shown !== b) {
    rings.replaceChildren();
    for (const o of B) if (o !== b && o[3] === b[3]) ring(o, 'same', 6);
    ring(b, 'main-halo', 6); ring(b, 'main', 6);
    q('.sw').style.background = b[4];
    q('.emo').textContent = b[3];
    q('.hex').textContent = b[4];
    q('.meta').textContent = b[5] + ' · ' + b[6] + ' h';
    q('.int').innerHTML = '<span>Intensidad</span>' + [1,2,3,4,5].map(n => '<b class="' + (n <= b[7] ? 'f' : '') + '"></b>').join('') + '<span>' + b[7] + '/5</span>';
    q('.also').textContent = b[8].length ? 'En ese mismo momento: ' + b[8].join(', ') : '';
    q('.also').style.display = b[8].length ? '' : 'none';
    shown = b;
  }
  place(b, e);
  tip.classList.add('on');
}
function place(b, e) {
  if (matchMedia('(pointer:coarse), (max-width:700px)').matches) return;
  const sr = stage.getBoundingClientRect(), k = sr.width / 2576;
  let x = e ? e.clientX - sr.left + 18 : (b[0] + b[2]) * k + 12;
  let y = e ? e.clientY - sr.top + 18 : (b[1] + 350) * k;
  const w = tip.offsetWidth, h = tip.offsetHeight;
  if (x + w > sr.width) x = (e ? e.clientX - sr.left - w - 18 : (b[0] - b[2]) * k - w - 12);
  if (x < 0) x = 4;
  if (y + h > sr.height) y = sr.height - h - 4;
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
}
function hide() {
  shown = null; pinned = null; rings.replaceChildren(); tip.classList.remove('on'); svg.style.cursor = '';
}
svg.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || pinned) return;
  const b = hit(toSvg(e));
  svg.style.cursor = b ? 'pointer' : '';
  b ? show(b, e) : (shown = null, rings.replaceChildren(), tip.classList.remove('on'));
});
svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pinned) { shown = null; rings.replaceChildren(); tip.classList.remove('on'); } });
svg.addEventListener('click', e => {
  const b = hit(toSvg(e));
  if (!b) return hide();
  if (pinned === b) return hide();
  pinned = null; shown = null; show(b, e); pinned = b;
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });

// Al entrar a Visualizar, las burbujas se dispersan y vuelven a su lugar en la gráfica.
let bubbleAnimationRunning = false;
function animateBubblesOnEntry() {
  if (bubbleAnimationRunning || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chartArt = svg.querySelector('image');
  if (!chartArt) return;
  bubbleAnimationRunning = true;

  const layer = document.createElementNS(NS, 'g');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.transition = 'opacity 560ms ease';
  const box = svg.viewBox.baseVal;
  const particles = B.map((b, index) => {
    const startX = box.x + Math.random() * box.width;
    const startY = box.y + Math.random() * box.height;
    const circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('cx', startX);
    circle.setAttribute('cy', startY);
    circle.setAttribute('r', b[2]);
    circle.setAttribute('fill', b[4]);
    circle.setAttribute('fill-opacity', '.82');
    circle.setAttribute('stroke', '#211f1c');
    circle.setAttribute('stroke-opacity', '.55');
    circle.setAttribute('stroke-width', '4');
    layer.appendChild(circle);
    return { circle, startX, startY, endX: b[0], endY: b[1], delay: index * 4.2 };
  });

  chartArt.style.transition = 'opacity 320ms ease';
  chartArt.style.opacity = '0';
  svg.insertBefore(layer, chartArt.nextSibling);
  svg.style.pointerEvents = 'none';
  void chartArt.getBoundingClientRect();

  const startTime = performance.now();
  const duration = 1750;
  function step(now) {
    if (!document.getElementById('visualizar').classList.contains('active')) {
      chartArt.style.opacity = '1';
      layer.remove();
      svg.style.pointerEvents = '';
      bubbleAnimationRunning = false;
      return;
    }
    let complete = true;
    for (const p of particles) {
      const progress = Math.max(0, Math.min(1, (now - startTime - p.delay) / duration));
      if (progress < 1) complete = false;
      const eased = 1 - Math.pow(1 - progress, 3);
      p.circle.setAttribute('cx', p.startX + (p.endX - p.startX) * eased);
      p.circle.setAttribute('cy', p.startY + (p.endY - p.startY) * eased);
    }
    if (!complete) return requestAnimationFrame(step);
    chartArt.style.opacity = '1';
    layer.style.opacity = '0';
    setTimeout(() => {
      layer.remove();
      svg.style.pointerEvents = '';
      bubbleAnimationRunning = false;
    }, 600);
  }
  requestAnimationFrame(step);
}

const visualizeScreen = document.getElementById('visualizar');
const weekVideo = document.getElementById('week-video');
let hasAnimatedAfterScroll = false;
window.addEventListener('scroll', () => {
  if (hasAnimatedAfterScroll || !visualizeScreen.classList.contains('active')) return;
  const videoBottom = weekVideo.getBoundingClientRect().bottom;
  const graphRect = svg.getBoundingClientRect();
  if (videoBottom <= 0 && graphRect.top < window.innerHeight && graphRect.bottom > 0) {
    hasAnimatedAfterScroll = true;
    animateBubblesOnEntry();
  }
}, { passive: true });
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (link.dataset.screen !== 'visualizar') hasAnimatedAfterScroll = false;
  });
});
