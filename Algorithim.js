ALGORITHM Sum_Distinct_Elements
    DECLARE Set1[ ], Set2[ ]
    DECLARE n1, n2, i, j, found, sum ← 0

    // ---- Add distinct elements from Set1 ----
    FOR i ← 0 TO n1 - 1
        found ← FALSE
        FOR j ← 0 TO n2 - 1
            IF Set1[i] = Set2[j] THEN
                found ← TRUE
            ENDIF
        ENDFOR

        IF found = FALSE THEN
            sum ← sum + Set1[i]
        ENDIF
    ENDFOR

    // ---- Add distinct elements from Set2 ----
    FOR i ← 0 TO n2 - 1
        found ← FALSE
        FOR j ← 0 TO n1 - 1
            IF Set2[i] = Set1[j] THEN
                found ← TRUE
            ENDIF
        ENDFOR

        IF found = FALSE THEN
            sum ← sum + Set2[i]
        ENDIF
    ENDFOR

    OUTPUT sum
END ALGORITHM

PROCEDURE dot_product(v1[ ], v2[ ], n, REF ps)
    DECLARE i
    ps ← 0
    FOR i ← 0 TO n - 1
        ps ← ps + (v1[i] * v2[i])
    ENDFOR
END PROCEDURE
