const $8a272e=((b,k,c)=>{const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++){k=(Math.imul(k,1103515245)+12345)>>>0;u[i]=r.charCodeAt(i)^(k>>>24)}return new TextDecoder().decode(u).split(c).map(s=>Object.keys({[s]:0})[0])})("Tuma85mmA4oNRtHBNw0Pq12F3vVzlSo0SWJLOxhg/bxlzcB6soG+cymO7LRMWdZke0pPTAvoVoZaE3pU+Gwl3vxBBVoeYHFFTyyfZzbnH8wVty/4zCtHrxM+50Of3PIiZHRHn+jIOBW884m1aemkCTM7qJE+/KI/mgWF9yGoe4pjO7kytxeLNYoB4VFD0h/6TfqwWeMNzqgqEKkxsnijgsEC54aun3Qr34P5K/fWzUVkgK2j0dvqcZoA7AZQGisPymBettOtRHmMpSwF4S+U/NTWkV4skR7rjSnaxvGFvnPuKT+VFiKBQn6cqGiqRJBG0v9sPB0NDYgf6ZNAIZhDP0LkJ4qYPYlao/2/oFaBAImrDJUbOOVY4yo8FCQkW8c+iBK3Lyz1srkqNb3HTVWixxsuaaF38czy7CgoZaKFAk5y8qepEVcUisaWEkJZF8dYv49THvI6CS0v+MzzBv1OMliknC2uLkxKqinKsil7ZliyLR6OWiXplb9X9YCQe/VwBtbxWYM2DEolLPjRkfqPxJRWxHqY99ScKxxoxKECS9CD/ktSldvIAZFQC7+seG2ggNo3U/ATJ4PyJVNXiPeXIfk6NZkbMuCIsNH3g7ezo2P3HTC2vfdbpdI7+ANq/F1MgjVH00XQWHsrClva9Eyol3fT7NnC/09IkPQ0WQx8GAfuFeJidxWDrEbP6DK+AeWtE9yXKeREvpvMU2z9DnosgPKBDz83KMIgnvSEOfYTVG0aMA765wIgG5tJuN6nzenFRLi2Pp+EPxwoSQBXhU0fwK8/t9ugMBUV9OmzGgghby2c6CMCoOe/IM9mMzlpEmVam72TOkG4nB56OAUQ8Ix4WPphopUN/hqLgA3+jSdmggxopEdLbyJTDESxGlhJZmY6anqydTJwlUo93Yxw2lEhySc1lfFazwKj2WYLAL4WcRhyzkGm74Pc4EfDoVrdV9AtyTEg67cDMsWrWMie6Ps7LMxKW1rwqHswDtrRBFWbMcij/ZY3ng2IskG5ddI7wRpjNhCCIV8E++UL/8wrSnY0opjSlTXgk61RKZw2yZi7l/Rm/rNZFSB2zzCLidpo5M2nvRmhN91xeOJ9my1HE2oEsHJG+HSQP1swpSIEaiPgNwe0Cj25KZuTTG3sp8nNflBiVjIi9B5xwbXkcze1YWRKAYGdbrRXkhCsKifn77XwOEvemTRBJ1wytAWgCIv9UlC6eMLyUnxtyveiOZnlrlzy4gmsh5/aEkBTyzFh7gx6Xx0xvIjlJMjnAzrsxDKcgNf4cmJXSXunRxKnuhIP/audCz73G1FaDhL5yrUqMYWBHEe2OBh8IwOg6ZH5+I0sisGKtV81FlGWaeOituHhUNI4zhAm994tFhaSdXeeclJxEPq9rP58V3Gs4Wyi2LvLdsDrRRuemqTdOXw972W+VRYDkWdbT+9oYjsrQE5UbsJ4RDRnr4qM2RFpS7V+gndlEdKD2YRByI+FDJ3SOJUOAknqQaY7KyKgxDlbWvi0yRHCQXbWX4KUXTX70N6ZfPyLJ+HW2AEMyHcELm2RnVOUJTVHK8pXH9Iq68Q5C/UPItezZt6kq1lJJadX0gMX4UPtdnh70FiuGaONRB2kUddgxe548fiAhsN3YPkq/d5iSqExt44jNEUUixiCnh1/8a/tUYy+rKEZrKeJeNa9Lc3rWiQEeWO5LVQRDLJraPwrvxVaL0OAE6NdNsmlKihAyevd9JqbsxeTNPTCug+GZ8kOwB9b1b/qAmQX3b8tver/VP+Ft1hZPnG1Rffe0ODDsIi8kjG/f5NtMAn92YXUoYCmt3BmEwKYus6cOhgDW9XKYp2Y4xXY//mkr9NoY+Zv6hWbQkaScww8fmqw9/ZqgvEH9YTZ6nuHOmGsBdfDUCAxONjz2dG/Yk3tUkT+dbwc9aP1WnRwxQKQOCUxRwlhbbkBOxUbSiGNlBzaNy7NiV7KtFj10bKEM8eoCLYHLhG0bX3mFdso6KqlSje9ThdwdeB3BsQMrdp8H+PTHELgjRDimylXg5Yq1zoQNqNTbtnfxknr9eoMURTgBkssNtXpZvHO1qv2GaveS67Ub+B/icbsHc2lcD152sXzYil3NLFARKT0TCQ4G9YUrBvIlW4ppsLGKYL6bW3Lji63geBkmvY8hKK6xJmFivfNiFjL6HKCDemXZ4H8mtq/ChY9DjfJyYAppoLkxX9weCvbv3AxJ08OxmRudHA1l9d/KwY1TPVBKXMWefvaAIBDJdkPyhNp19/L3r5NLii51QQeRv5A8CdTZfAv7hUPqAEAqg5t03FndLBkjt95OXuFrBQkUlEK68XOumTiGZNZpgVNExfAKXLU2lI8GHBm+LTcFJjGtTqSsZeRlLKz02uDq1BD1SOb22bRfaocxJcxymq8g5cHdHYEK0ib542nWa69bQErLeAyEJmRsPYqjSVrhNtR4Rht6EOmlIS720NiGOVvDmUNNKZWoNJzcMa0I8eUHuVqJqXfjA5bx3/Jmc+auc3sntJeIPChzYZAeR2MBdLqx63PH8ZQKFyLQFz6C4gcTWUk0j0CTR+Gp0c0R5aHCuv9CNbAnsehjk2ApAKhlMvbIWOBZRaYOYD45hHtdLMacuu69X8wDNFS9y4BlzzI7UqeBN1ksAQC5PiDTETyebyfSEXgD5JX/RSj+5cUl/Ny2PX33ewswiZ68dl5X9c2Kuvciuuuj2IbauEynX9LPZyp9NE9f2GktyZNA4DVN261JRgxDahWqGtZWQfSjc3abF2w9iymj81UjeZOL3ouadFeQ++yo32W1KA2bwXfpXulijHtK+W6giQqzTI9OqdwF2KN6zxHoah9cH+NX9D8cUXs8O6g5Z2+JOh4dKpA4tAYQin4HI9AiOD7DmoRx2B3rTGdTE5XXaEHYFUx/CJ4OfvhTmDSAxzh03aa3/DUl7weQvg4Yk9LvCum1NJpKvWoLXu2fzcOsNBLTK7Jtz/JTMWNZLCNDKIIcx50ye5cm9eWdbNlZggnjBwTMlXjclCImDNhodZbscz+kB1E+mCTCFlPC1BhWeyN2CUmmcoSrEIKYNOUgubQumSJh0fBGuLOAi5s33yxoVVQV672S0LqtVQAWo4H51rTh/4JKPHlJ3Zej93H/HfHbkqE26Sbfm81cKVVp1CYlW09o7+wtvmWYsaEse6Kjmbb93edURqdaR/4Z1o1NID9ObQzsrINg62P7nLBN8SxRsyEf9nj3QGVTUJFbvAFqfjjqWX8d0MrNPIVSlr8qK6KYKKXGpFjTMMLMqnqO7epkOxenwt6+YxYnL+uVJCcuQEzdQkZHupxkj4xzbl2/vzRKVy9TF1wDB0seEO7aGIZ7gl/zPZwatXv3qevDgoc/WEOXcwMPj0PDj0I8v1TubZylzVKOF61y9rVoIgh5o+FkXj6k0xYvXJ7GPiU7dwms2lgEaDx6VogkIikfs0WSn/ZrhCUbiyf5NrIPTBpMYQIpYZ0WET3XI03+1qqqetrB+5rXF12k5vsVwMvl4gX1EtcxvHrzctl1kc3/6tfnTVN8dxDopq6EtAvhAQD7eSAWMPRiy6LvBy3wHUxBPpSbUZq4X9Tb61A1SW13w9+yZW1eZdztVeaJR7hY6hIxBky/fDWvrS6X/enD5/8YAAJATQ2ly3ezQpQmiv4uBjHKhXDLkak/ZJXz4zjpCvb1Msn9H8g6nvRz5soCqNdbQlMkA2Mg2AMVOtmCgFG/HKQQCEfH/sxVJkVmN7HF+1T+mJGLndLDXQBC4b4SNaRTJYN63BpymtbOs9s9INPaH47nXZc3eDl0xTvCeugB2D1kNV0slSrrqalyhM5p3vpgrRU8i+KArtrJXnQUl0bYIBgzQ7i21mgeSaFSK6K/RdvYzlFtAw70Qnb7tkU3bKDi4wAqHiZBg2vQ9NekMutZTVDafe+jBho9rZpLnna1ml1hrQ9Ol2uVi0/Qmt2oEn2HHpEAsya1dAYXSiKsiukRq82tW+q2+VNGQiwAdCZGcon/Ysf+uMZ5c+KnQ03FBLpxFADYjhEoaDdceePp24Im1LsXtjOzCO9zWk+Vah0RSTVLM0NukV3+08mQYAUib+7daq3lR1WsADTZWXjlkhjMbTfTn9bgvoHZbcTMEq2ViQuat6SMa8Ko2sxBOtQ9LoRBhznG+8ZWxkBIeHjE98+0YvkgAcQ+OqeUQ3Ts1qCtduB9NPlV5cstNdq2RE+89olMExivzfx7qChB8OcU70Ozd5lGV1aEQipMrLNKnEiU+DUg4H3Pz9FbGV7RMebS8VsV6aqRgLkDjU3FIb6GdNkBmuoqt7brmO4h8khGTdb+5f4XWB/ijMcyG2WyPlPeToRmI3hyjHCoeicymAPiEbEU5I4/AzpkhfoFxRNrHHQRbbd2R4qQdt35f7zAcHkqyMcRYEpuGdMZKFNCZhJgbEtbmR0XwkdXtcJOZ+U9W7+JKOJ/3KoM3khvLc+Gv8SvCe28u4mGH7Omq0ArtRzHEM0x5NhRtVb2oxzVZCnE9pVqwmOWE9qrRFvdF5y45Sm5PeWvB+VG1Hyh/oLRlRlUjFzinOdXTdHpNlCT50Sv+mMyjn3DF7SuN6aToCwZSHsEYsgPlgH+WrTkvFUzuvNfC9zEtifyLGlBIDy2CYq4CTMFk6kT4dQVw5+DoHlZ+gYr3fDCnCmsjqrGTORHe9BLFv2YOLWLA/oq8akedrLKxCq0saii6J5Jmfg80ChqEwgxDRefNc3sUiVDMst7Hd66yqWR40RRJuLm6jCJKbezhQKKr6OvWNiM+jeFlpWcMW/iiSGLGKtXiy9SxDFZewuaGtoyjH6qBFI6HbzZFtPG5RAW/dtcnFiiD2ly45y6z0W4ojZloHCfjUYl6WxGs4UZxh3Xy5rlPhwSnEyLs3wG2MBQ30eoiCaKlq7E4+/f5ViMw7V9E5UnQNC/avh/qrzakUIfAFmW/Uoxnem97bWHBdwLYHy7yJR6ZjUAFNVnM8kcZIYtz2jfXSCUoYjmysxaY0EoAe6/7gz4lmu0SiOQJ2h5osES08m0FHjz+8q9aHdiKbQsi85ms7647K7mXqo0bV9c6ttWfE/uiXd7Oa6S4o/nG/0ZI1+0lCMrmV+ao6ypFt3gxTtOkjWD6pXtSboJVR7vGHFnzEl1UueHEbjwCK7mnisn7J9jAbb7PupzfsFM8dhkxv6H/LR3sGj/OMBbL93RX1y7EN759fjJFT8kTPSvCmI/NLjMeGpKLqlagALZQ7iOOiGPLmF0w6JfD04ZTfdG+2QN9cjsaW5cHiTn/4enCXdVkStqxh3Ro7EJPOp/qYlq0/PvOzoDcYgj1sTIlJm4j/1T1HCnfT/wPw1ans8Ax90w6dzvNegmjLrrjLN68EMacwhzlGOsB1c25wdgQYjTTHozK3zbDXJKuIDejH6t7JNUy00olWldzTjhAEStVfUOMneXdoL5PUNbD72hQvGSFeYUIyho0/sRlowo2TE7VQM5sYgwDWRc3ex7n+nYpAvLo+Nzn8abQb30NwR1W5td7sdMR+Lsk7KfpJ8St1LoZoE6BCdjLNr4rtrrgN+DlB2f2IRkGCyaKxoRgvrphcmoJbaK3c6KHaEB5rHtLkk/2LkCuLyVRyC7xTdgE16g0G8LP9CmYcrSMi98mvfmf8ia6gv5wi1rwOVYeLb/hWeb8p7nlamhtOv3ye0trntN+2WVv7AYvtoASvQMUbjk8xsiGJRpAUzJZugL+8gbYHenXqCcAwH63u9SLzxQA8mGof6ldlF3ifj6uXyq6KEQu/eMJTxNCmuibWidvme9eEhlFNhsWSbYGdaAmQu5nLpBWolRGQfIIiTi3roMWRd7FNWDMy3n9ziAbOZvI69eEzjHd7mCz5eNd8kjUNEqDt2k2W4O7raGtRh7xxxTdAJcI7BmKwihFXsHTuc3RyasEE3qq420k26VlNeOxX/bZBfOIg6YIxMNmhea1zUGiuRxzDtRKLHJZOV8XSS5RNnYk+8vP467yG1IwmsllBY57j0AT8k+JoXpNQ6UlFJs3eZElGWxcU0b6LEgeLEmA1R4/tSJ18iOgEJ0CEiO5xsRCjoLAWK+3D0KPvA+L+MEPf+uC9S7G3mgQuWm9ooT30btbiDhT4H4XFGG50NM52iNVzKzB0qpfc+bCD2CMa/LbJC2Mq+TBdxvTKfqMG+x7/dvvMiFwKUc0HhKXAyoc+SBqpdg5FSEV+MRShd0LLw2PAK0FQLNLRn7DtcEQ5wbrC9qy5P3NU/HIgB0TxJHumCR/QfyYyZJgDtBMa9xt6LANgqDCI+KFwmaAtWIafr5NYYj7rpJXfhYj4jQSrtxRNG7W7pQXiYgEtbFKWJIBC7aAu3ySlxHgV9kl3oDFWtyW8FCuJjd4sd1YD4pTzU1ZYvCkLicUqChCLeyJrtM+mN1qqxuwa+x1W5c0rRhDpzqdbzKNWCZLQOx2kFyuAvxHFzvxP7m/bWnSFr5MrGIDa/XS/GjbDM8FukqbuS1rVrC6Rl2LJt6LDEv3F9bqnZXdPgKi2aytivXGRlXz1thML3uYdHTHYcQqmQI+ieHiFMOykFdTdSXL68UVkzw6wryV5qErhX9KguUwfDlzstq50uhjvM2mZQasF5DgfTrq59DN9geFdrWJcSt7acfCI+XX7ogqeYGk2sSsefQ6ZzHU7DLl3Jou8afx9+vF0lgKlsYp/UHJl/m9ACQPHFOfXWUQyTOMusTGVS5f5uWiasS2/6QGnx4kV/TDsAg/895/8V30y8NsLy266fqG6NZl7WMTvU9k5m/uGSI7NZd1L04ng5uVerLn2Kgq5z1shP8Sg5v7AIIQXQUrffPX6lXuans7H3Qyjo3cDilqZtko5x43k1HM+bDg1muaZI+jvrmp94rMuoycmS4JlsKvVKOR70tscg/AKVRQecOcZkdZvT4BFev2Suz6lxdMVqpxXzVFbh5uMCn6q5CYl2oKsLdB1fvHdy0TVPnCvi9woOIrRg9GswWpxVqANZNZdQd8eKWK9Pc3Z42O4aIvq6xtHtvgxsD789slYd6JtAYCJ/PwbOdjU1YB39OxtdXK3/2+Xeu1Uo0Vt4o6ZA35+RgMGA7eEP+vOD5X9VftBILU17ndggb+EbDh7m9NErAp2swEbAF+zvpupdfLGx5qD0eDFgxbU81UOA65swznoIUPL7G29TNaeOlSs7OccOpVS55IwhWHfmYYC3Ap3BbyxUvhfDg5BzdgmtHHmGQz9H7d017kr4fzGzWxLddXdX5kbmbCJk0eco3y1ofoZtEI3pqfv51xJDvCqOwue9OfJhz6VMRYC4UhhKxCbdK8LHxAQqQEgpwC08NqJrhBoIcIktj65WKlvSLxJYtvtIoHNhUUly9FXcozcddzrd+KLfnr0MM0V9NeD3YAqporoG5uchmgEHZSiKHw52MAQ+Lqt2N+JUjBvaZN+jQhNry2MZW2VvKF9XtwbLSdRijveP72yI5oIMiLIxxzI/y6EgZ+Wco2DHGwWnpy9ON0yWQL+OKgrD4fRCZzTv/5+dRhwEOM1oINY8U1yVOV1NrSFHqEeZPxSJxxoYx2mNEVpEBIja6FPSvrP9/McyTHdIgakVcEAaXIzXrRu++pChP1lqdH4i7rfq5nKMCcKkCPbKMPmRILsna/iPPz8gK+w+mNQxtpDTmesZ+gp+wVHjsf0yqiOujGa9y59eLtyT0Lt5LoMVQzQb7fsSiD0Wd3AQl2aqXCbIjqNZWWvH2gCgcq08GV+L6wbg3svvubn7p9hBJaEYRZPJl2YW2+0BgkXYnHF9Db9rhbVFsoRDD0H/oqbDUmektJMm8coUOZmeQPucbEJhG+lquF4Mq5iy/8DWKUEhHNY3yxR4pHE4dI1z+0n/qImv4AZZpFhR53hgLfkDzKGiL6DDEj3eDGeP/lu+xfaGBJWD7BEPNBvn9Xu/dgBnXMwUNFHntRZMtHoHH8MHRoQ/aXhPQBZXfwyR1m4zv6jV2WIoyKtSUyKmxhZG4PYwoBGm/zS+w7GWZ8TZxfWQi6VHZJm3zvmtux1v99cV9i6ENn0afAcL4xorOQDjonhskD8YXIxnYE+tpRa1+B7P5uqpTITW1/pv/As+XV14oBaNh9rsJC+URiLKA12MIYilkLHYDcUD8cTEhhifTK8b9c6GiZA3MFTSmJYOzXAXJi58rLdl8O0H4PtEyDmE6utr37C5UoouI9r8jNnEUcHrtDW1KgsjUT4uCB3J1hmcd7yMOXSufuFxlXjxARc5VLlFTuyu0aLdoRYrIq44rY5Am/9gJNXBs/HAroUOqPrLtnirm4Had9Zyv7j8S6JPLrLPYetJAKZTifWBU9H5L3wfQT0bM7bN2+9RNcSU4wupnlEBDp66Bc6n7ZNKgktZL9vSrM22h6pfrSmvibBgiIdpUU/l73njsAUpd6zv0tSfrwsZ5KsFwodyDqrOonZ1X72cxuXEtkZBFCcPLDZwref00YxySL5M3BEBMVH0G4FEUixDSjy2S8FbbGWw7hgpS+2cXedy7MVpitSHj7rlJD2qVKcdTxj1N12prQMTgtnz5iP8yDyOUaCWqXGC9iCU3G+EAiBcJY//vUzZfVO/JHOuWGCgnEEwkLyAPDfzoSNMrPm9eVb2RpnmNBtKkSQUGVbngakY2KSpKo3ZJhc0xWJnRUgSl5ssWHlmc2Y/zVv2SmlOvGj/SAPTQ9dsPWyZ9SiGvefqMITVqjukZptwu/TSDEvPm1YYKhzKdqnk66nBN72xOArreHt5pv/q6uFngYbHFrZ68Pr82kZYbTw9VYhOGACd022OFdpclppyNNDS8MtPdowR0xXEnraebeS4zA7+N3HDxtZXvXzIME244uCFjdTzIJIUtTSVlqG8mtMzV7zHsRcYv6xfUqssQfStmtMjbetkYAMIb2gQyvYuimqT3jdJf31mqGRHDpcpIDngBRZ8mEXicJksx7h377A6MpSzSLd08J0POhOdaAw2ZXyzjB+MBQcCrMAl12SUp3u+0kbn6SJz64jJt8HCV/p2Aj+ZD6rHyHkeqtZiyDj9qb3GARQmKC2rjRvGhddkBeVue9OVpmGY0F7Mz6kpMDnuYzmqTzTNQqTa0eJYylfZXeiv/YhZNabDL66BU3g4sd9gL3M/Fnc8/KShL1NSSe8anU+mZgQcYO/I0ArXR2GWbWFas4hDlC5tfgrQf//WRuBvRxfNFEsWRzPycm64ceB8JOQDneNTUbJWm8Wlf6bu4+3IK64ckchNLi1rLRsF/PSB+VeSX9FdrwOVmR8+Q9bff7GiazOQzDwVuOfojq+gXoMq7IUUMf5dKLMvEX9+D8he9sb3APEtQmyCn3xRpdsmVA0n1svHI4L32hslGpYm05eImjWoop/pUZLzfHihNEayKPMnYGyfyUsU9RZ7spXA4bdba8kEIKlZ1EHEg/QjIgIbxlfJOEv3BLTpXqAuUXMlCzxdkH8XSEtVQ8HtjBBZPUmzBRpt7OemTaiuEDuwK3ATUeIgiNFyhYjzoYomL6qwWhvDhecg/lzkGAQLZytPYpMNIdP4bmwvnwMrKT8Lgu2AtNqcNHPWlwdYbaJ23lOsKkeCJMEOfGzK0FQj44+NXzo/5HFLEurCaDmh48GZn15P17EUVPtx5ELxCQ3/aW5MzoDDe/GktdA02+pYmZgJqnxrDZzwWUJakZrvf7vcn+LebNkz6EnY0AGOkYw+syLnS6mOVBkHrVZ043KrZkOSnS25wq9Amkq0Z47mc5G2XOjJa9dd235yjdBt8playXRsMcxWsoEgimdhxL1NI90l7j25QDxGiW0hhGhuyjFXGyRLFk0em5mzFIA7mf9VlXcP8haJMkQ0BM1JHeexUodGQFFoculZF0JLT6+VVNtwagJXqismi5VILFCkRwqITs+1z43BN371yG1prav3LXqZGNWkQK+AyM+hCiVIXIlWPMZJqFOKr5ESg2QAVgLHDjuj3u46ehBB1AW5kF1hp2poqvv7QFByAuulUwsxJQ/Y9DM8/TCt9Ly1/ZCZOse5mdcgpUK7WGbObDgMQujwB6OnR0wS9/vdTtls2hwwbdaafbqtOo6lYTX3aMyoRWqhuw/FKGZx83pU9bGg8vj/lEqM0QfLFPQ87ICx+L5pY06ihL4H9mDnZiXLr0DR7i//peqeZ7n7rtak6QBoB0QC5UzGoJqfUHPdtKLpxV7oChoS+9Ufi523SXwMFTdduw7Tv/AqIt+VbmGQvtvzNBsIN4T8BQ//LDiVGXh6ZT7SR9af6V3FJsGDjRtkjx2ipGtat2nhm1hrFFLwNSUAZl539JacUy8ekVZWCGMT4ey7fqgG5Uje3gKda0Dg2l8r8miOGiIy+z0AAfEDav6rXqSOG5WG278YKtY1qe2HGjiGyNHF7cwfidNL2Jnau4I+OAzyruGIcp5TuhwJqE1bT+JM/tYsNVkV7NXkz9hpIj15CmrioFHJ7ItsKJzX+upxKRojDqjjYEv5+p3RSyR/RAB68+/6QuBRv2LRyrE1U0/wfJ3nl6MYyk+kJJWp2sx9I4k=",292615626,"\u0000");var TexCodec = (() => {
    var _scriptName = globalThis.document?.currentScript?.src;
    return async function (moduleArg = {}) {
        var Module = moduleArg;
        var ENVIRONMENT_IS_WEB = !!globalThis.window;
        var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
        var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != $8a272e[0];
        var programArgs = [];
        var thisProgram = $8a272e[1];
        var quit_ = (status, toThrow) => { throw toThrow; };
        if (typeof __filename != $8a272e[2]) {
            _scriptName = __filename;
        }
        else if (ENVIRONMENT_IS_WORKER) {
            _scriptName = self.location.href;
        }
        var scriptDirectory = "";
        function locateFile(path) { if (Module[$8a272e[3]]) {
            return Module[$8a272e[3]](path, scriptDirectory);
        } return scriptDirectory + path; }
        var readAsync, readBinary;
        if (ENVIRONMENT_IS_NODE) {
            var fs = require($8a272e[4]);
            scriptDirectory = __dirname + $8a272e[5];
            readBinary = filename => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename); return ret; };
            readAsync = async (filename, binary = true) => { filename = isFileURI(filename) ? new URL(filename) : filename; var ret = fs.readFileSync(filename, binary ? undefined : $8a272e[6]); return ret; };
            if (process.argv.length > 1) {
                thisProgram = process.argv[1].replace(/\\/g, $8a272e[5]);
            }
            programArgs = process.argv.slice(2);
            quit_ = (status, toThrow) => { process.exitCode = status; throw toThrow; };
        }
        else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            try {
                scriptDirectory = new URL($8a272e[7], _scriptName).href;
            }
            catch { }
            {
                if (ENVIRONMENT_IS_WORKER) {
                    readBinary = url => { var xhr = new XMLHttpRequest; xhr.open($8a272e[8], url, false); xhr.responseType = $8a272e[9]; xhr.send(null); return new Uint8Array(xhr.response); };
                }
                readAsync = async (url) => { var response = await fetch(url, { credentials: $8a272e[10] }); if (response.ok) {
                    return response.arrayBuffer();
                } throw new Error(response.status + $8a272e[11] + response.url); };
            }
        }
        else { }
        var out = console.log.bind(console);
        var err = console.error.bind(console);
        var wasmBinary;
        var ABORT = false;
        var isFileURI = filename => filename.startsWith($8a272e[12]);
        class EmscriptenEH {
        }
        class EmscriptenSjLj extends EmscriptenEH {
        }
        var runtimeInitialized = false;
        function getMemoryBuffer() { return wasmMemory.buffer; }
        function updateMemoryViews() { if (HEAP8?.buffer?.resizable)
            return; var b = getMemoryBuffer(); HEAP8 = new Int8Array(b); HEAP16 = new Int16Array(b); Module[$8a272e[13]] = HEAPU8 = new Uint8Array(b); HEAP32 = new Int32Array(b); HEAPU32 = new Uint32Array(b); Module[$8a272e[14]] = HEAPF32 = new Float32Array(b); HEAPF64 = new Float64Array(b); HEAP64 = new BigInt64Array(b); }
        function preRun() { var preRun = Module[$8a272e[15]]; if (preRun) {
            if (typeof preRun == $8a272e[16])
                preRun = [preRun];
            onPreRuns.push(...preRun);
        } callRuntimeCallbacks(onPreRuns); }
        function initRuntime() { runtimeInitialized = true; wasmExports[$8a272e[17]](); }
        function postRun() { var postRun = Module[$8a272e[18]]; if (postRun) {
            if (typeof postRun == $8a272e[16])
                postRun = [postRun];
            onPostRuns.push(...postRun);
        } callRuntimeCallbacks(onPostRuns); }
        function abort(what) { Module[$8a272e[19]]?.(what); what = `${$8a272e[20]}${what}${$8a272e[21]}`; err(what); ABORT = true; what += $8a272e[22]; var e = new WebAssembly.RuntimeError(what); throw e; }
        var wasmBinaryFile;
        function findWasmBinary() { return locateFile($8a272e[23]); }
        function getBinarySync(file) { if (readBinary) {
            return readBinary(file);
        } throw $8a272e[24]; }
        async function getWasmBinary(binaryFile) { if (!wasmBinary) {
            try {
                var response = await readAsync(binaryFile);
                return new Uint8Array(response);
            }
            catch { }
        } return getBinarySync(binaryFile); }
        async function instantiateArrayBuffer(binaryFile, imports) { try {
            var binary = await getWasmBinary(binaryFile);
            var instance = await WebAssembly.instantiate(binary, imports);
            return instance;
        }
        catch (reason) {
            err(`${$8a272e[25]}${reason}`);
            abort(reason);
        } }
        async function instantiateAsync(binary, binaryFile, imports) { if (!binary && !ENVIRONMENT_IS_NODE) {
            try {
                var response = fetch(binaryFile, { credentials: $8a272e[10] });
                var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
                return instantiationResult;
            }
            catch (reason) {
                err(`${$8a272e[26]}${reason}`);
                err($8a272e[27]);
            }
        } return instantiateArrayBuffer(binaryFile, imports); }
        function getWasmImports() { var imports = { a: wasmImports }; return imports; }
        async function createWasm() { function receiveInstance(instance) { wasmExports = instance.exports; assignWasmExports(wasmExports); updateMemoryViews(); return wasmExports; } function receiveInstantiationResult(result) { return receiveInstance(result[$8a272e[28]]); } var info = getWasmImports(); var instantiateWasm = Module[$8a272e[29]]; if (instantiateWasm) {
            return new Promise(resolve => { instantiateWasm(info, inst => resolve(receiveInstance(inst))); });
        } wasmBinaryFile ??= findWasmBinary(); var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info); var exports = receiveInstantiationResult(result); return exports; }
        class ExitStatus {
            name = $8a272e[30];
            constructor(status) { this.message = `${$8a272e[31]}${status}${$8a272e[21]}`; this.status = status; }
        }
        var HEAP8;
        var callRuntimeCallbacks = callbacks => { while (callbacks.length > 0) {
            callbacks.shift()(Module);
        } };
        var onPostRuns = [];
        var onPreRuns = [];
        var noExitRuntime = true;
        var stackRestore = val => __emscripten_stack_restore(val);
        var stackSave = () => _emscripten_stack_get_current();
        var __abort_js = () => abort("");
        var getHeapMax = () => 2147483648;
        var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
        var growMemory = size => { var oldHeapSize = wasmMemory.buffer.byteLength; var pages = (size - oldHeapSize + 65535) / 65536 | 0; try {
            wasmMemory.grow(pages);
            updateMemoryViews();
            return 1;
        }
        catch (e) { } };
        var HEAPU8;
        var _emscripten_resize_heap = requestedSize => { var oldSize = HEAPU8.length; requestedSize >>>= 0; var maxHeapSize = getHeapMax(); if (requestedSize > maxHeapSize) {
            return false;
        } for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
            var overGrownHeapSize = oldSize * (1 + .2 / cutDown);
            overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
            var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
            var replacement = growMemory(newSize);
            if (replacement) {
                return true;
            }
        } return false; };
        var printCharBuffers = [null, [], []];
        var UTF8Decoder = globalThis.TextDecoder && new TextDecoder;
        var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => { var maxIdx = idx + maxBytesToRead; if (ignoreNul)
            return maxIdx; while (heapOrArray[idx] && !(idx >= maxIdx))
            ++idx; return idx; };
        var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => { var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul); if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
            return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
        } var str = ""; while (idx < endPtr) {
            var u0 = heapOrArray[idx++];
            if (!(u0 & 128)) {
                str += String.fromCharCode(u0);
                continue;
            }
            var u1 = heapOrArray[idx++] & 63;
            if ((u0 & 224) == 192) {
                str += String.fromCharCode((u0 & 31) << 6 | u1);
                continue;
            }
            var u2 = heapOrArray[idx++] & 63;
            if ((u0 & 240) == 224) {
                u0 = (u0 & 15) << 12 | u1 << 6 | u2;
            }
            else {
                u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
            }
            if (u0 < 65536) {
                str += String.fromCharCode(u0);
            }
            else {
                var ch = u0 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
            }
        } return str; };
        var printChar = (stream, curr) => { var buffer = printCharBuffers[stream]; if (!curr || curr === 10) {
            (stream === 1 ? out : err)(UTF8ArrayToString(buffer));
            buffer.length = 0;
        }
        else {
            buffer.push(curr);
        } };
        var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
        var HEAPU32;
        var _fd_write = (fd, iov, iovcnt, pnum) => { var num = 0; for (var i = 0; i < iovcnt; i++) {
            var ptr = HEAPU32[iov >> 2];
            var len = HEAPU32[iov + 4 >> 2];
            iov += 8;
            for (var j = 0; j < len; j++) {
                printChar(fd, HEAPU8[ptr + j]);
            }
            num += len;
        } HEAPU32[pnum >> 2] = num; return 0; };
        var getCFunc = ident => { var func = Module[$8a272e[32] + ident]; return func; };
        var writeArrayToMemory = (array, buffer) => { HEAP8.set(array, buffer); };
        var lengthBytesUTF8 = str => { var len = 0; for (var i = 0; i < str.length; ++i) {
            var c = str.charCodeAt(i);
            if (c <= 127) {
                len++;
            }
            else if (c <= 2047) {
                len += 2;
            }
            else if (c >= 55296 && c <= 57343) {
                len += 4;
                ++i;
            }
            else {
                len += 3;
            }
        } return len; };
        var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => { if (!(maxBytesToWrite > 0))
            return 0; var startIdx = outIdx; var endIdx = outIdx + maxBytesToWrite - 1; for (var i = 0; i < str.length; ++i) {
            var u = str.codePointAt(i);
            if (u <= 127) {
                if (outIdx >= endIdx)
                    break;
                heap[outIdx++] = u;
            }
            else if (u <= 2047) {
                if (outIdx + 1 >= endIdx)
                    break;
                heap[outIdx++] = 192 | u >> 6;
                heap[outIdx++] = 128 | u & 63;
            }
            else if (u <= 65535) {
                if (outIdx + 2 >= endIdx)
                    break;
                heap[outIdx++] = 224 | u >> 12;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
            }
            else {
                if (outIdx + 3 >= endIdx)
                    break;
                heap[outIdx++] = 240 | u >> 18;
                heap[outIdx++] = 128 | u >> 12 & 63;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
                i++;
            }
        } heap[outIdx] = 0; return outIdx - startIdx; };
        var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
        var stackAlloc = sz => __emscripten_stack_alloc(sz);
        var stringToUTF8OnStack = str => { var size = lengthBytesUTF8(str) + 1; var ret = stackAlloc(size); stringToUTF8(str, ret, size); return ret; };
        var ccall = (ident, returnType, argTypes, args, opts) => { var toC = { string: str => { var ret = 0; if (str !== null && str !== undefined && str !== 0) {
                ret = stringToUTF8OnStack(str);
            } return ret; }, array: arr => { var ret = stackAlloc(arr.length); writeArrayToMemory(arr, ret); return ret; } }; function convertReturnValue(ret) { if (returnType === $8a272e[33]) {
            return UTF8ToString(ret);
        } if (returnType === $8a272e[34])
            return Boolean(ret); return ret; } var func = getCFunc(ident); var cArgs = []; var stack = 0; if (args) {
            for (var i = 0; i < args.length; i++) {
                var converter = toC[argTypes[i]];
                if (converter) {
                    if (!stack)
                        stack = stackSave();
                    cArgs[i] = converter(args[i]);
                }
                else {
                    cArgs[i] = args[i];
                }
            }
        } var ret = func(...cArgs); function onDone(ret) { if (stack)
            stackRestore(stack); return convertReturnValue(ret); } ret = onDone(ret); return ret; };
        var cwrap = (ident, returnType, argTypes, opts) => { var numericArgs = !argTypes || argTypes.every(type => type === $8a272e[35] || type === $8a272e[34]); var numericRet = returnType !== $8a272e[33]; if (numericRet && numericArgs && !opts) {
            return getCFunc(ident);
        } return (...args) => ccall(ident, returnType, argTypes, args, opts); };
        var HEAPF32;
        var HEAP16;
        var HEAP32;
        var HEAPF64;
        var HEAP64;
        function getValue(ptr, type = $8a272e[36]) { if (type.endsWith($8a272e[37]))
            type = $8a272e[37]; switch (type) {
            case $8a272e[38]: return HEAP8[ptr];
            case $8a272e[36]: return HEAP8[ptr];
            case $8a272e[39]: return HEAP16[ptr >> 1];
            case $8a272e[40]: return HEAP32[ptr >> 2];
            case $8a272e[41]: return HEAP64[ptr >> 3];
            case $8a272e[42]: return HEAPF32[ptr >> 2];
            case $8a272e[43]: return HEAPF64[ptr >> 3];
            case $8a272e[37]: return HEAPU32[ptr >> 2];
            default: abort(`${$8a272e[44]}${type}`);
        } }
        function setValue(ptr, value, type = $8a272e[36]) { if (type.endsWith($8a272e[37]))
            type = $8a272e[37]; switch (type) {
            case $8a272e[38]:
                HEAP8[ptr] = value;
                break;
            case $8a272e[36]:
                HEAP8[ptr] = value;
                break;
            case $8a272e[39]:
                HEAP16[ptr >> 1] = value;
                break;
            case $8a272e[40]:
                HEAP32[ptr >> 2] = value;
                break;
            case $8a272e[41]:
                HEAP64[ptr >> 3] = BigInt(value);
                break;
            case $8a272e[42]:
                HEAPF32[ptr >> 2] = value;
                break;
            case $8a272e[43]:
                HEAPF64[ptr >> 3] = value;
                break;
            case $8a272e[37]:
                HEAPU32[ptr >> 2] = value;
                break;
            default: abort(`${$8a272e[45]}${type}`);
        } }
        {
            if (Module[$8a272e[46]])
                noExitRuntime = Module[$8a272e[46]];
            if (Module[$8a272e[47]])
                out = Module[$8a272e[47]];
            if (Module[$8a272e[48]])
                err = Module[$8a272e[48]];
            if (Module[$8a272e[49]])
                programArgs = Module[$8a272e[49]];
            if (Module[$8a272e[50]])
                thisProgram = Module[$8a272e[50]];
            var preInit = Module[$8a272e[51]];
            if (preInit) {
                if (typeof preInit == $8a272e[16])
                    Module[$8a272e[51]] = preInit = [preInit];
                while (preInit.length > 0) {
                    preInit.shift()();
                }
            }
        }
        Module[$8a272e[52]] = ccall;
        Module[$8a272e[53]] = cwrap;
        Module[$8a272e[54]] = setValue;
        Module[$8a272e[55]] = getValue;
        Module[$8a272e[56]] = UTF8ToString;
        var _texc_version, _texc_version_string, _texc_build_info, _texc_format_name, _texc_result_str, _texc_block_dims, _texc_encoded_size, _texc_decoded_size, _texc_can_decode, _texc_can_encode, _texc_is_paletted, _texc_palette_size, _texc_decode_paletted, _texc_decode, _malloc, _free, _texc_decode_f32, _texc_encode_options_init, _texc_encode_ex, _texc_encode, _texc_encode_f32, _texc_swizzled_size, _texc_unswizzled_size, _texc_unswizzle, _texc_swizzle, _texc_reswizzle, _texc_get_surface_layout, _texc_ps5_detect_tile_mode, _texc_ps5_default_tile_mode, _texc_unswizzle_mip, _texc_reswizzle_mip, _texc_get_volume_layout, _texc_unswizzle_volume_mip, _texc_reswizzle_volume_mip, _texc_decode_swizzled, _texc_alloc, _texc_free, _texc_profile_name, _texc_profile_bytes_per_pixel, _texc_convert_profile, _texc_flip_y, _texc_flip_x, _texc_crop, _texc_last_error, _texc_encode_with_options, _texc_decode_alloc, _texc_decode_f32_alloc, _texc_decode_swizzled_alloc, _texc_decode_paletted_alloc, _texc_encode_alloc, _texc_swizzle_alloc, _texc_unswizzle_mip_alloc, _texc_unswizzle_volume_mip_alloc, _texc_decode_rgba8, _texc_encode_rgba8, _texc_encoded_size_rgba8, _texc_decode_bc1, _texc_encode_bc1, _texc_encoded_size_bc1, _texc_decode_bc2, _texc_encode_bc2, _texc_encoded_size_bc2, _texc_decode_bc3, _texc_encode_bc3, _texc_encoded_size_bc3, _texc_decode_bc4, _texc_encode_bc4, _texc_encoded_size_bc4, _texc_decode_bc4_snorm, _texc_encode_bc4_snorm, _texc_encoded_size_bc4_snorm, _texc_decode_bc5, _texc_encode_bc5, _texc_encoded_size_bc5, _texc_decode_bc5_snorm, _texc_encode_bc5_snorm, _texc_encoded_size_bc5_snorm, _texc_decode_bc6h_uf16, _texc_encode_bc6h_uf16, _texc_encoded_size_bc6h_uf16, _texc_decode_bc6h_sf16, _texc_encode_bc6h_sf16, _texc_encoded_size_bc6h_sf16, _texc_decode_bc7, _texc_encode_bc7, _texc_encoded_size_bc7, _texc_decode_etc1_rgb, _texc_encode_etc1_rgb, _texc_encoded_size_etc1_rgb, _texc_decode_etc2_rgb, _texc_encode_etc2_rgb, _texc_encoded_size_etc2_rgb, _texc_decode_etc2_rgba1, _texc_encode_etc2_rgba1, _texc_encoded_size_etc2_rgba1, _texc_decode_etc2_rgba8, _texc_encode_etc2_rgba8, _texc_encoded_size_etc2_rgba8, _texc_decode_eac_r11, _texc_encode_eac_r11, _texc_encoded_size_eac_r11, _texc_decode_eac_r11_signed, _texc_encode_eac_r11_signed, _texc_encoded_size_eac_r11_signed, _texc_decode_eac_rg11, _texc_encode_eac_rg11, _texc_encoded_size_eac_rg11, _texc_decode_eac_rg11_signed, _texc_encode_eac_rg11_signed, _texc_encoded_size_eac_rg11_signed, _texc_decode_pvrtc1_2bpp_rgb, _texc_encode_pvrtc1_2bpp_rgb, _texc_encoded_size_pvrtc1_2bpp_rgb, _texc_decode_pvrtc1_2bpp_rgba, _texc_encode_pvrtc1_2bpp_rgba, _texc_encoded_size_pvrtc1_2bpp_rgba, _texc_decode_pvrtc1_4bpp_rgb, _texc_encode_pvrtc1_4bpp_rgb, _texc_encoded_size_pvrtc1_4bpp_rgb, _texc_decode_pvrtc1_4bpp_rgba, _texc_encode_pvrtc1_4bpp_rgba, _texc_encoded_size_pvrtc1_4bpp_rgba, _texc_decode_pvrtc2_2bpp, _texc_encode_pvrtc2_2bpp, _texc_encoded_size_pvrtc2_2bpp, _texc_decode_pvrtc2_4bpp, _texc_encode_pvrtc2_4bpp, _texc_encoded_size_pvrtc2_4bpp, _texc_decode_astc_4x4, _texc_encode_astc_4x4, _texc_encoded_size_astc_4x4, _texc_decode_astc_5x4, _texc_encode_astc_5x4, _texc_encoded_size_astc_5x4, _texc_decode_astc_5x5, _texc_encode_astc_5x5, _texc_encoded_size_astc_5x5, _texc_decode_astc_6x5, _texc_encode_astc_6x5, _texc_encoded_size_astc_6x5, _texc_decode_astc_6x6, _texc_encode_astc_6x6, _texc_encoded_size_astc_6x6, _texc_decode_astc_8x5, _texc_encode_astc_8x5, _texc_encoded_size_astc_8x5, _texc_decode_astc_8x6, _texc_encode_astc_8x6, _texc_encoded_size_astc_8x6, _texc_decode_astc_8x8, _texc_encode_astc_8x8, _texc_encoded_size_astc_8x8, _texc_decode_astc_10x5, _texc_encode_astc_10x5, _texc_encoded_size_astc_10x5, _texc_decode_astc_10x6, _texc_encode_astc_10x6, _texc_encoded_size_astc_10x6, _texc_decode_astc_10x8, _texc_encode_astc_10x8, _texc_encoded_size_astc_10x8, _texc_decode_astc_10x10, _texc_encode_astc_10x10, _texc_encoded_size_astc_10x10, _texc_decode_astc_12x10, _texc_encode_astc_12x10, _texc_encoded_size_astc_12x10, _texc_decode_astc_12x12, _texc_encode_astc_12x12, _texc_encoded_size_astc_12x12, _texc_decode_atc_rgb, _texc_encode_atc_rgb, _texc_encoded_size_atc_rgb, _texc_decode_atc_rgba_explicit, _texc_encode_atc_rgba_explicit, _texc_encoded_size_atc_rgba_explicit, _texc_decode_atc_rgba_interpolated, _texc_encode_atc_rgba_interpolated, _texc_encoded_size_atc_rgba_interpolated, _texc_decode_etc1_rgb_a_atlas, _texc_encode_etc1_rgb_a_atlas, _texc_encoded_size_etc1_rgb_a_atlas, _texc_decode_pvrtc1_4bpp_rgb_a_atlas, _texc_encode_pvrtc1_4bpp_rgb_a_atlas, _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas, _texc_decode_etc2_rgb_a_atlas, _texc_encode_etc2_rgb_a_atlas, _texc_encoded_size_etc2_rgb_a_atlas, _texc_decode_pica_etc1_rgb8, _texc_encode_pica_etc1_rgb8, _texc_encoded_size_pica_etc1_rgb8, _texc_decode_pica_etc1_rgb8a4, _texc_encode_pica_etc1_rgb8a4, _texc_encoded_size_pica_etc1_rgb8a4, _texc_decode_wii_i4, _texc_encode_wii_i4, _texc_encoded_size_wii_i4, _texc_decode_wii_i8, _texc_encode_wii_i8, _texc_encoded_size_wii_i8, _texc_decode_wii_ia4, _texc_encode_wii_ia4, _texc_encoded_size_wii_ia4, _texc_decode_wii_ia8, _texc_encode_wii_ia8, _texc_encoded_size_wii_ia8, _texc_decode_wii_rgb565, _texc_encode_wii_rgb565, _texc_encoded_size_wii_rgb565, _texc_decode_wii_rgb5a3, _texc_encode_wii_rgb5a3, _texc_encoded_size_wii_rgb5a3, _texc_decode_wii_rgba8, _texc_encode_wii_rgba8, _texc_encoded_size_wii_rgba8, _texc_decode_wii_cmpr, _texc_encode_wii_cmpr, _texc_encoded_size_wii_cmpr, _texc_decode_wii_c4, _texc_encode_wii_c4, _texc_encoded_size_wii_c4, _texc_decode_wii_c8, _texc_encode_wii_c8, _texc_encoded_size_wii_c8, _texc_decode_wii_c14x2, _texc_encode_wii_c14x2, _texc_encoded_size_wii_c14x2, _texc_unswizzle_ps4, _texc_reswizzle_ps4, _texc_swizzle_ps4, _texc_swizzled_size_ps4, _texc_unswizzle_ps5, _texc_reswizzle_ps5, _texc_swizzle_ps5, _texc_swizzled_size_ps5, _texc_unswizzle_switch, _texc_reswizzle_switch, _texc_swizzle_switch, _texc_swizzled_size_switch, _texc_unswizzle_psvita, _texc_reswizzle_psvita, _texc_swizzle_psvita, _texc_swizzled_size_psvita, _texc_unswizzle_x360, _texc_reswizzle_x360, _texc_swizzle_x360, _texc_swizzled_size_x360, _texc_unswizzle_psp, _texc_reswizzle_psp, _texc_swizzle_psp, _texc_swizzled_size_psp, _texc_unswizzle_n3ds, _texc_reswizzle_n3ds, _texc_swizzle_n3ds, _texc_swizzled_size_n3ds, _texc_unswizzle_wiiu, _texc_reswizzle_wiiu, _texc_swizzle_wiiu, _texc_swizzled_size_wiiu, _texc_unswizzle_dx12_64kb, _texc_reswizzle_dx12_64kb, _texc_swizzle_dx12_64kb, _texc_swizzled_size_dx12_64kb, _texc_unswizzle_switch2, _texc_reswizzle_switch2, _texc_swizzle_switch2, _texc_swizzled_size_switch2, __emscripten_stack_restore, __emscripten_stack_alloc, _emscripten_stack_get_current, memory, __indirect_function_table, wasmMemory;
        function assignWasmExports(wasmExports) { _texc_version = Module[$8a272e[57]] = wasmExports[$8a272e[58]]; _texc_version_string = Module[$8a272e[59]] = wasmExports[$8a272e[60]]; _texc_build_info = Module[$8a272e[61]] = wasmExports[$8a272e[62]]; _texc_format_name = Module[$8a272e[63]] = wasmExports[$8a272e[64]]; _texc_result_str = Module[$8a272e[65]] = wasmExports[$8a272e[66]]; _texc_block_dims = Module[$8a272e[67]] = wasmExports[$8a272e[68]]; _texc_encoded_size = Module[$8a272e[69]] = wasmExports[$8a272e[70]]; _texc_decoded_size = Module[$8a272e[71]] = wasmExports[$8a272e[72]]; _texc_can_decode = Module[$8a272e[73]] = wasmExports[$8a272e[74]]; _texc_can_encode = Module[$8a272e[75]] = wasmExports[$8a272e[76]]; _texc_is_paletted = Module[$8a272e[77]] = wasmExports[$8a272e[78]]; _texc_palette_size = Module[$8a272e[79]] = wasmExports[$8a272e[80]]; _texc_decode_paletted = Module[$8a272e[81]] = wasmExports[$8a272e[82]]; _texc_decode = Module[$8a272e[83]] = wasmExports[$8a272e[84]]; _malloc = Module[$8a272e[85]] = wasmExports[$8a272e[86]]; _free = Module[$8a272e[87]] = wasmExports[$8a272e[88]]; _texc_decode_f32 = Module[$8a272e[89]] = wasmExports[$8a272e[90]]; _texc_encode_options_init = Module[$8a272e[91]] = wasmExports[$8a272e[92]]; _texc_encode_ex = Module[$8a272e[93]] = wasmExports[$8a272e[94]]; _texc_encode = Module[$8a272e[95]] = wasmExports[$8a272e[96]]; _texc_encode_f32 = Module[$8a272e[97]] = wasmExports[$8a272e[98]]; _texc_swizzled_size = Module[$8a272e[99]] = wasmExports[$8a272e[100]]; _texc_unswizzled_size = Module[$8a272e[101]] = wasmExports[$8a272e[102]]; _texc_unswizzle = Module[$8a272e[103]] = wasmExports[$8a272e[104]]; _texc_swizzle = Module[$8a272e[105]] = wasmExports[$8a272e[106]]; _texc_reswizzle = Module[$8a272e[107]] = wasmExports[$8a272e[108]]; _texc_get_surface_layout = Module[$8a272e[109]] = wasmExports[$8a272e[110]]; _texc_ps5_detect_tile_mode = Module[$8a272e[111]] = wasmExports[$8a272e[112]]; _texc_ps5_default_tile_mode = Module[$8a272e[113]] = wasmExports[$8a272e[114]]; _texc_unswizzle_mip = Module[$8a272e[115]] = wasmExports[$8a272e[116]]; _texc_reswizzle_mip = Module[$8a272e[117]] = wasmExports[$8a272e[118]]; _texc_get_volume_layout = Module[$8a272e[119]] = wasmExports[$8a272e[120]]; _texc_unswizzle_volume_mip = Module[$8a272e[121]] = wasmExports[$8a272e[122]]; _texc_reswizzle_volume_mip = Module[$8a272e[123]] = wasmExports[$8a272e[124]]; _texc_decode_swizzled = Module[$8a272e[125]] = wasmExports[$8a272e[126]]; _texc_alloc = Module[$8a272e[127]] = wasmExports[$8a272e[128]]; _texc_free = Module[$8a272e[129]] = wasmExports[$8a272e[130]]; _texc_profile_name = Module[$8a272e[131]] = wasmExports[$8a272e[132]]; _texc_profile_bytes_per_pixel = Module[$8a272e[133]] = wasmExports[$8a272e[134]]; _texc_convert_profile = Module[$8a272e[135]] = wasmExports[$8a272e[136]]; _texc_flip_y = Module[$8a272e[137]] = wasmExports[$8a272e[138]]; _texc_flip_x = Module[$8a272e[139]] = wasmExports[$8a272e[140]]; _texc_crop = Module[$8a272e[141]] = wasmExports[$8a272e[142]]; _texc_last_error = Module[$8a272e[143]] = wasmExports[$8a272e[144]]; _texc_encode_with_options = Module[$8a272e[145]] = wasmExports[$8a272e[146]]; _texc_decode_alloc = Module[$8a272e[147]] = wasmExports[$8a272e[148]]; _texc_decode_f32_alloc = Module[$8a272e[149]] = wasmExports[$8a272e[150]]; _texc_decode_swizzled_alloc = Module[$8a272e[151]] = wasmExports[$8a272e[32]]; _texc_decode_paletted_alloc = Module[$8a272e[152]] = wasmExports[$8a272e[153]]; _texc_encode_alloc = Module[$8a272e[154]] = wasmExports[$8a272e[155]]; _texc_swizzle_alloc = Module[$8a272e[156]] = wasmExports[$8a272e[157]]; _texc_unswizzle_mip_alloc = Module[$8a272e[158]] = wasmExports[$8a272e[159]]; _texc_unswizzle_volume_mip_alloc = Module[$8a272e[160]] = wasmExports[$8a272e[161]]; _texc_decode_rgba8 = Module[$8a272e[162]] = wasmExports[$8a272e[163]]; _texc_encode_rgba8 = Module[$8a272e[164]] = wasmExports[$8a272e[165]]; _texc_encoded_size_rgba8 = Module[$8a272e[166]] = wasmExports[$8a272e[167]]; _texc_decode_bc1 = Module[$8a272e[168]] = wasmExports[$8a272e[169]]; _texc_encode_bc1 = Module[$8a272e[170]] = wasmExports[$8a272e[171]]; _texc_encoded_size_bc1 = Module[$8a272e[172]] = wasmExports[$8a272e[173]]; _texc_decode_bc2 = Module[$8a272e[174]] = wasmExports[$8a272e[175]]; _texc_encode_bc2 = Module[$8a272e[176]] = wasmExports[$8a272e[177]]; _texc_encoded_size_bc2 = Module[$8a272e[178]] = wasmExports[$8a272e[179]]; _texc_decode_bc3 = Module[$8a272e[180]] = wasmExports[$8a272e[181]]; _texc_encode_bc3 = Module[$8a272e[182]] = wasmExports[$8a272e[183]]; _texc_encoded_size_bc3 = Module[$8a272e[184]] = wasmExports[$8a272e[185]]; _texc_decode_bc4 = Module[$8a272e[186]] = wasmExports[$8a272e[187]]; _texc_encode_bc4 = Module[$8a272e[188]] = wasmExports[$8a272e[189]]; _texc_encoded_size_bc4 = Module[$8a272e[190]] = wasmExports[$8a272e[191]]; _texc_decode_bc4_snorm = Module[$8a272e[192]] = wasmExports[$8a272e[193]]; _texc_encode_bc4_snorm = Module[$8a272e[194]] = wasmExports[$8a272e[195]]; _texc_encoded_size_bc4_snorm = Module[$8a272e[196]] = wasmExports[$8a272e[197]]; _texc_decode_bc5 = Module[$8a272e[198]] = wasmExports[$8a272e[199]]; _texc_encode_bc5 = Module[$8a272e[200]] = wasmExports[$8a272e[201]]; _texc_encoded_size_bc5 = Module[$8a272e[202]] = wasmExports[$8a272e[203]]; _texc_decode_bc5_snorm = Module[$8a272e[204]] = wasmExports[$8a272e[205]]; _texc_encode_bc5_snorm = Module[$8a272e[206]] = wasmExports[$8a272e[207]]; _texc_encoded_size_bc5_snorm = Module[$8a272e[208]] = wasmExports[$8a272e[209]]; _texc_decode_bc6h_uf16 = Module[$8a272e[210]] = wasmExports[$8a272e[211]]; _texc_encode_bc6h_uf16 = Module[$8a272e[212]] = wasmExports[$8a272e[213]]; _texc_encoded_size_bc6h_uf16 = Module[$8a272e[214]] = wasmExports[$8a272e[215]]; _texc_decode_bc6h_sf16 = Module[$8a272e[216]] = wasmExports[$8a272e[217]]; _texc_encode_bc6h_sf16 = Module[$8a272e[218]] = wasmExports[$8a272e[219]]; _texc_encoded_size_bc6h_sf16 = Module[$8a272e[220]] = wasmExports[$8a272e[221]]; _texc_decode_bc7 = Module[$8a272e[222]] = wasmExports[$8a272e[223]]; _texc_encode_bc7 = Module[$8a272e[224]] = wasmExports[$8a272e[225]]; _texc_encoded_size_bc7 = Module[$8a272e[226]] = wasmExports[$8a272e[227]]; _texc_decode_etc1_rgb = Module[$8a272e[228]] = wasmExports[$8a272e[229]]; _texc_encode_etc1_rgb = Module[$8a272e[230]] = wasmExports[$8a272e[231]]; _texc_encoded_size_etc1_rgb = Module[$8a272e[232]] = wasmExports[$8a272e[233]]; _texc_decode_etc2_rgb = Module[$8a272e[234]] = wasmExports[$8a272e[235]]; _texc_encode_etc2_rgb = Module[$8a272e[236]] = wasmExports[$8a272e[237]]; _texc_encoded_size_etc2_rgb = Module[$8a272e[238]] = wasmExports[$8a272e[239]]; _texc_decode_etc2_rgba1 = Module[$8a272e[240]] = wasmExports[$8a272e[241]]; _texc_encode_etc2_rgba1 = Module[$8a272e[242]] = wasmExports[$8a272e[243]]; _texc_encoded_size_etc2_rgba1 = Module[$8a272e[244]] = wasmExports[$8a272e[245]]; _texc_decode_etc2_rgba8 = Module[$8a272e[246]] = wasmExports[$8a272e[247]]; _texc_encode_etc2_rgba8 = Module[$8a272e[248]] = wasmExports[$8a272e[249]]; _texc_encoded_size_etc2_rgba8 = Module[$8a272e[250]] = wasmExports[$8a272e[251]]; _texc_decode_eac_r11 = Module[$8a272e[252]] = wasmExports[$8a272e[253]]; _texc_encode_eac_r11 = Module[$8a272e[254]] = wasmExports[$8a272e[255]]; _texc_encoded_size_eac_r11 = Module[$8a272e[256]] = wasmExports[$8a272e[257]]; _texc_decode_eac_r11_signed = Module[$8a272e[258]] = wasmExports[$8a272e[259]]; _texc_encode_eac_r11_signed = Module[$8a272e[260]] = wasmExports[$8a272e[261]]; _texc_encoded_size_eac_r11_signed = Module[$8a272e[262]] = wasmExports[$8a272e[263]]; _texc_decode_eac_rg11 = Module[$8a272e[264]] = wasmExports[$8a272e[265]]; _texc_encode_eac_rg11 = Module[$8a272e[266]] = wasmExports[$8a272e[267]]; _texc_encoded_size_eac_rg11 = Module[$8a272e[268]] = wasmExports[$8a272e[269]]; _texc_decode_eac_rg11_signed = Module[$8a272e[270]] = wasmExports[$8a272e[271]]; _texc_encode_eac_rg11_signed = Module[$8a272e[272]] = wasmExports[$8a272e[273]]; _texc_encoded_size_eac_rg11_signed = Module[$8a272e[274]] = wasmExports[$8a272e[275]]; _texc_decode_pvrtc1_2bpp_rgb = Module[$8a272e[276]] = wasmExports[$8a272e[277]]; _texc_encode_pvrtc1_2bpp_rgb = Module[$8a272e[278]] = wasmExports[$8a272e[279]]; _texc_encoded_size_pvrtc1_2bpp_rgb = Module[$8a272e[280]] = wasmExports[$8a272e[281]]; _texc_decode_pvrtc1_2bpp_rgba = Module[$8a272e[282]] = wasmExports[$8a272e[283]]; _texc_encode_pvrtc1_2bpp_rgba = Module[$8a272e[284]] = wasmExports[$8a272e[285]]; _texc_encoded_size_pvrtc1_2bpp_rgba = Module[$8a272e[286]] = wasmExports[$8a272e[287]]; _texc_decode_pvrtc1_4bpp_rgb = Module[$8a272e[288]] = wasmExports[$8a272e[289]]; _texc_encode_pvrtc1_4bpp_rgb = Module[$8a272e[290]] = wasmExports[$8a272e[291]]; _texc_encoded_size_pvrtc1_4bpp_rgb = Module[$8a272e[292]] = wasmExports[$8a272e[293]]; _texc_decode_pvrtc1_4bpp_rgba = Module[$8a272e[294]] = wasmExports[$8a272e[295]]; _texc_encode_pvrtc1_4bpp_rgba = Module[$8a272e[296]] = wasmExports[$8a272e[297]]; _texc_encoded_size_pvrtc1_4bpp_rgba = Module[$8a272e[298]] = wasmExports[$8a272e[299]]; _texc_decode_pvrtc2_2bpp = Module[$8a272e[300]] = wasmExports[$8a272e[301]]; _texc_encode_pvrtc2_2bpp = Module[$8a272e[302]] = wasmExports[$8a272e[303]]; _texc_encoded_size_pvrtc2_2bpp = Module[$8a272e[304]] = wasmExports[$8a272e[305]]; _texc_decode_pvrtc2_4bpp = Module[$8a272e[306]] = wasmExports[$8a272e[307]]; _texc_encode_pvrtc2_4bpp = Module[$8a272e[308]] = wasmExports[$8a272e[309]]; _texc_encoded_size_pvrtc2_4bpp = Module[$8a272e[310]] = wasmExports[$8a272e[311]]; _texc_decode_astc_4x4 = Module[$8a272e[312]] = wasmExports[$8a272e[313]]; _texc_encode_astc_4x4 = Module[$8a272e[314]] = wasmExports[$8a272e[315]]; _texc_encoded_size_astc_4x4 = Module[$8a272e[316]] = wasmExports[$8a272e[317]]; _texc_decode_astc_5x4 = Module[$8a272e[318]] = wasmExports[$8a272e[319]]; _texc_encode_astc_5x4 = Module[$8a272e[320]] = wasmExports[$8a272e[321]]; _texc_encoded_size_astc_5x4 = Module[$8a272e[322]] = wasmExports[$8a272e[323]]; _texc_decode_astc_5x5 = Module[$8a272e[324]] = wasmExports[$8a272e[325]]; _texc_encode_astc_5x5 = Module[$8a272e[326]] = wasmExports[$8a272e[327]]; _texc_encoded_size_astc_5x5 = Module[$8a272e[328]] = wasmExports[$8a272e[329]]; _texc_decode_astc_6x5 = Module[$8a272e[330]] = wasmExports[$8a272e[331]]; _texc_encode_astc_6x5 = Module[$8a272e[332]] = wasmExports[$8a272e[333]]; _texc_encoded_size_astc_6x5 = Module[$8a272e[334]] = wasmExports[$8a272e[335]]; _texc_decode_astc_6x6 = Module[$8a272e[336]] = wasmExports[$8a272e[337]]; _texc_encode_astc_6x6 = Module[$8a272e[338]] = wasmExports[$8a272e[339]]; _texc_encoded_size_astc_6x6 = Module[$8a272e[340]] = wasmExports[$8a272e[341]]; _texc_decode_astc_8x5 = Module[$8a272e[342]] = wasmExports[$8a272e[343]]; _texc_encode_astc_8x5 = Module[$8a272e[344]] = wasmExports[$8a272e[345]]; _texc_encoded_size_astc_8x5 = Module[$8a272e[346]] = wasmExports[$8a272e[347]]; _texc_decode_astc_8x6 = Module[$8a272e[348]] = wasmExports[$8a272e[349]]; _texc_encode_astc_8x6 = Module[$8a272e[350]] = wasmExports[$8a272e[351]]; _texc_encoded_size_astc_8x6 = Module[$8a272e[352]] = wasmExports[$8a272e[353]]; _texc_decode_astc_8x8 = Module[$8a272e[354]] = wasmExports[$8a272e[355]]; _texc_encode_astc_8x8 = Module[$8a272e[356]] = wasmExports[$8a272e[357]]; _texc_encoded_size_astc_8x8 = Module[$8a272e[358]] = wasmExports[$8a272e[359]]; _texc_decode_astc_10x5 = Module[$8a272e[360]] = wasmExports[$8a272e[361]]; _texc_encode_astc_10x5 = Module[$8a272e[362]] = wasmExports[$8a272e[363]]; _texc_encoded_size_astc_10x5 = Module[$8a272e[364]] = wasmExports[$8a272e[365]]; _texc_decode_astc_10x6 = Module[$8a272e[366]] = wasmExports[$8a272e[367]]; _texc_encode_astc_10x6 = Module[$8a272e[368]] = wasmExports[$8a272e[369]]; _texc_encoded_size_astc_10x6 = Module[$8a272e[370]] = wasmExports[$8a272e[371]]; _texc_decode_astc_10x8 = Module[$8a272e[372]] = wasmExports[$8a272e[373]]; _texc_encode_astc_10x8 = Module[$8a272e[374]] = wasmExports[$8a272e[375]]; _texc_encoded_size_astc_10x8 = Module[$8a272e[376]] = wasmExports[$8a272e[377]]; _texc_decode_astc_10x10 = Module[$8a272e[378]] = wasmExports[$8a272e[379]]; _texc_encode_astc_10x10 = Module[$8a272e[380]] = wasmExports[$8a272e[381]]; _texc_encoded_size_astc_10x10 = Module[$8a272e[382]] = wasmExports[$8a272e[383]]; _texc_decode_astc_12x10 = Module[$8a272e[384]] = wasmExports[$8a272e[385]]; _texc_encode_astc_12x10 = Module[$8a272e[386]] = wasmExports[$8a272e[387]]; _texc_encoded_size_astc_12x10 = Module[$8a272e[388]] = wasmExports[$8a272e[389]]; _texc_decode_astc_12x12 = Module[$8a272e[390]] = wasmExports[$8a272e[391]]; _texc_encode_astc_12x12 = Module[$8a272e[392]] = wasmExports[$8a272e[393]]; _texc_encoded_size_astc_12x12 = Module[$8a272e[394]] = wasmExports[$8a272e[395]]; _texc_decode_atc_rgb = Module[$8a272e[396]] = wasmExports[$8a272e[397]]; _texc_encode_atc_rgb = Module[$8a272e[398]] = wasmExports[$8a272e[399]]; _texc_encoded_size_atc_rgb = Module[$8a272e[400]] = wasmExports[$8a272e[401]]; _texc_decode_atc_rgba_explicit = Module[$8a272e[402]] = wasmExports[$8a272e[403]]; _texc_encode_atc_rgba_explicit = Module[$8a272e[404]] = wasmExports[$8a272e[405]]; _texc_encoded_size_atc_rgba_explicit = Module[$8a272e[406]] = wasmExports[$8a272e[407]]; _texc_decode_atc_rgba_interpolated = Module[$8a272e[408]] = wasmExports[$8a272e[409]]; _texc_encode_atc_rgba_interpolated = Module[$8a272e[410]] = wasmExports[$8a272e[411]]; _texc_encoded_size_atc_rgba_interpolated = Module[$8a272e[412]] = wasmExports[$8a272e[413]]; _texc_decode_etc1_rgb_a_atlas = Module[$8a272e[414]] = wasmExports[$8a272e[415]]; _texc_encode_etc1_rgb_a_atlas = Module[$8a272e[416]] = wasmExports[$8a272e[417]]; _texc_encoded_size_etc1_rgb_a_atlas = Module[$8a272e[418]] = wasmExports[$8a272e[419]]; _texc_decode_pvrtc1_4bpp_rgb_a_atlas = Module[$8a272e[420]] = wasmExports[$8a272e[421]]; _texc_encode_pvrtc1_4bpp_rgb_a_atlas = Module[$8a272e[422]] = wasmExports[$8a272e[423]]; _texc_encoded_size_pvrtc1_4bpp_rgb_a_atlas = Module[$8a272e[424]] = wasmExports[$8a272e[425]]; _texc_decode_etc2_rgb_a_atlas = Module[$8a272e[426]] = wasmExports[$8a272e[427]]; _texc_encode_etc2_rgb_a_atlas = Module[$8a272e[428]] = wasmExports[$8a272e[429]]; _texc_encoded_size_etc2_rgb_a_atlas = Module[$8a272e[430]] = wasmExports[$8a272e[431]]; _texc_decode_pica_etc1_rgb8 = Module[$8a272e[432]] = wasmExports[$8a272e[433]]; _texc_encode_pica_etc1_rgb8 = Module[$8a272e[434]] = wasmExports[$8a272e[435]]; _texc_encoded_size_pica_etc1_rgb8 = Module[$8a272e[436]] = wasmExports[$8a272e[437]]; _texc_decode_pica_etc1_rgb8a4 = Module[$8a272e[438]] = wasmExports[$8a272e[439]]; _texc_encode_pica_etc1_rgb8a4 = Module[$8a272e[440]] = wasmExports[$8a272e[441]]; _texc_encoded_size_pica_etc1_rgb8a4 = Module[$8a272e[442]] = wasmExports[$8a272e[443]]; _texc_decode_wii_i4 = Module[$8a272e[444]] = wasmExports[$8a272e[445]]; _texc_encode_wii_i4 = Module[$8a272e[446]] = wasmExports[$8a272e[447]]; _texc_encoded_size_wii_i4 = Module[$8a272e[448]] = wasmExports[$8a272e[449]]; _texc_decode_wii_i8 = Module[$8a272e[450]] = wasmExports[$8a272e[451]]; _texc_encode_wii_i8 = Module[$8a272e[452]] = wasmExports[$8a272e[453]]; _texc_encoded_size_wii_i8 = Module[$8a272e[454]] = wasmExports[$8a272e[455]]; _texc_decode_wii_ia4 = Module[$8a272e[456]] = wasmExports[$8a272e[457]]; _texc_encode_wii_ia4 = Module[$8a272e[458]] = wasmExports[$8a272e[459]]; _texc_encoded_size_wii_ia4 = Module[$8a272e[460]] = wasmExports[$8a272e[461]]; _texc_decode_wii_ia8 = Module[$8a272e[462]] = wasmExports[$8a272e[463]]; _texc_encode_wii_ia8 = Module[$8a272e[464]] = wasmExports[$8a272e[465]]; _texc_encoded_size_wii_ia8 = Module[$8a272e[466]] = wasmExports[$8a272e[467]]; _texc_decode_wii_rgb565 = Module[$8a272e[468]] = wasmExports[$8a272e[469]]; _texc_encode_wii_rgb565 = Module[$8a272e[470]] = wasmExports[$8a272e[471]]; _texc_encoded_size_wii_rgb565 = Module[$8a272e[472]] = wasmExports[$8a272e[473]]; _texc_decode_wii_rgb5a3 = Module[$8a272e[474]] = wasmExports[$8a272e[475]]; _texc_encode_wii_rgb5a3 = Module[$8a272e[476]] = wasmExports[$8a272e[477]]; _texc_encoded_size_wii_rgb5a3 = Module[$8a272e[478]] = wasmExports[$8a272e[479]]; _texc_decode_wii_rgba8 = Module[$8a272e[480]] = wasmExports[$8a272e[481]]; _texc_encode_wii_rgba8 = Module[$8a272e[482]] = wasmExports[$8a272e[483]]; _texc_encoded_size_wii_rgba8 = Module[$8a272e[484]] = wasmExports[$8a272e[485]]; _texc_decode_wii_cmpr = Module[$8a272e[486]] = wasmExports[$8a272e[487]]; _texc_encode_wii_cmpr = Module[$8a272e[488]] = wasmExports[$8a272e[489]]; _texc_encoded_size_wii_cmpr = Module[$8a272e[490]] = wasmExports[$8a272e[491]]; _texc_decode_wii_c4 = Module[$8a272e[492]] = wasmExports[$8a272e[493]]; _texc_encode_wii_c4 = Module[$8a272e[494]] = wasmExports[$8a272e[495]]; _texc_encoded_size_wii_c4 = Module[$8a272e[496]] = wasmExports[$8a272e[497]]; _texc_decode_wii_c8 = Module[$8a272e[498]] = wasmExports[$8a272e[499]]; _texc_encode_wii_c8 = Module[$8a272e[500]] = wasmExports[$8a272e[501]]; _texc_encoded_size_wii_c8 = Module[$8a272e[502]] = wasmExports[$8a272e[503]]; _texc_decode_wii_c14x2 = Module[$8a272e[504]] = wasmExports[$8a272e[505]]; _texc_encode_wii_c14x2 = Module[$8a272e[506]] = wasmExports[$8a272e[507]]; _texc_encoded_size_wii_c14x2 = Module[$8a272e[508]] = wasmExports[$8a272e[509]]; _texc_unswizzle_ps4 = Module[$8a272e[510]] = wasmExports[$8a272e[511]]; _texc_reswizzle_ps4 = Module[$8a272e[512]] = wasmExports[$8a272e[513]]; _texc_swizzle_ps4 = Module[$8a272e[514]] = wasmExports[$8a272e[515]]; _texc_swizzled_size_ps4 = Module[$8a272e[516]] = wasmExports[$8a272e[517]]; _texc_unswizzle_ps5 = Module[$8a272e[518]] = wasmExports[$8a272e[519]]; _texc_reswizzle_ps5 = Module[$8a272e[520]] = wasmExports[$8a272e[521]]; _texc_swizzle_ps5 = Module[$8a272e[522]] = wasmExports[$8a272e[523]]; _texc_swizzled_size_ps5 = Module[$8a272e[524]] = wasmExports[$8a272e[525]]; _texc_unswizzle_switch = Module[$8a272e[526]] = wasmExports[$8a272e[527]]; _texc_reswizzle_switch = Module[$8a272e[528]] = wasmExports[$8a272e[529]]; _texc_swizzle_switch = Module[$8a272e[530]] = wasmExports[$8a272e[531]]; _texc_swizzled_size_switch = Module[$8a272e[532]] = wasmExports[$8a272e[533]]; _texc_unswizzle_psvita = Module[$8a272e[534]] = wasmExports[$8a272e[535]]; _texc_reswizzle_psvita = Module[$8a272e[536]] = wasmExports[$8a272e[537]]; _texc_swizzle_psvita = Module[$8a272e[538]] = wasmExports[$8a272e[539]]; _texc_swizzled_size_psvita = Module[$8a272e[540]] = wasmExports[$8a272e[541]]; _texc_unswizzle_x360 = Module[$8a272e[542]] = wasmExports[$8a272e[543]]; _texc_reswizzle_x360 = Module[$8a272e[544]] = wasmExports[$8a272e[545]]; _texc_swizzle_x360 = Module[$8a272e[546]] = wasmExports[$8a272e[547]]; _texc_swizzled_size_x360 = Module[$8a272e[548]] = wasmExports[$8a272e[549]]; _texc_unswizzle_psp = Module[$8a272e[550]] = wasmExports[$8a272e[551]]; _texc_reswizzle_psp = Module[$8a272e[552]] = wasmExports[$8a272e[553]]; _texc_swizzle_psp = Module[$8a272e[554]] = wasmExports[$8a272e[555]]; _texc_swizzled_size_psp = Module[$8a272e[556]] = wasmExports[$8a272e[557]]; _texc_unswizzle_n3ds = Module[$8a272e[558]] = wasmExports[$8a272e[559]]; _texc_reswizzle_n3ds = Module[$8a272e[560]] = wasmExports[$8a272e[561]]; _texc_swizzle_n3ds = Module[$8a272e[562]] = wasmExports[$8a272e[563]]; _texc_swizzled_size_n3ds = Module[$8a272e[564]] = wasmExports[$8a272e[565]]; _texc_unswizzle_wiiu = Module[$8a272e[566]] = wasmExports[$8a272e[567]]; _texc_reswizzle_wiiu = Module[$8a272e[568]] = wasmExports[$8a272e[569]]; _texc_swizzle_wiiu = Module[$8a272e[570]] = wasmExports[$8a272e[571]]; _texc_swizzled_size_wiiu = Module[$8a272e[572]] = wasmExports[$8a272e[573]]; _texc_unswizzle_dx12_64kb = Module[$8a272e[574]] = wasmExports[$8a272e[575]]; _texc_reswizzle_dx12_64kb = Module[$8a272e[576]] = wasmExports[$8a272e[577]]; _texc_swizzle_dx12_64kb = Module[$8a272e[578]] = wasmExports[$8a272e[579]]; _texc_swizzled_size_dx12_64kb = Module[$8a272e[580]] = wasmExports[$8a272e[581]]; _texc_unswizzle_switch2 = Module[$8a272e[582]] = wasmExports[$8a272e[583]]; _texc_reswizzle_switch2 = Module[$8a272e[584]] = wasmExports[$8a272e[585]]; _texc_swizzle_switch2 = Module[$8a272e[586]] = wasmExports[$8a272e[587]]; _texc_swizzled_size_switch2 = Module[$8a272e[588]] = wasmExports[$8a272e[589]]; __emscripten_stack_restore = wasmExports[$8a272e[590]]; __emscripten_stack_alloc = wasmExports[$8a272e[591]]; _emscripten_stack_get_current = wasmExports[$8a272e[592]]; memory = wasmMemory = wasmExports[$8a272e[593]]; __indirect_function_table = wasmExports[$8a272e[594]]; }
        var wasmImports = { c: __abort_js, b: _emscripten_resize_heap, a: _fd_write };
        async function run() { preRun(); var setStatus = Module[$8a272e[595]]; if (setStatus) {
            setStatus($8a272e[596]);
            await new Promise(resolve => setTimeout(resolve, 1));
            setTimeout(setStatus, 1, "");
        } if (ABORT)
            return; initRuntime(); Module[$8a272e[597]]?.(); postRun(); }
        var wasmExports;
        wasmExports = await createWasm();
        await run();
        ;
        return Module;
    };
})();
if (typeof exports === $8a272e[598] && typeof module === $8a272e[598]) {
    module.exports = TexCodec;
    module.exports.default = TexCodec;
}
else if (typeof define === $8a272e[16] && define[$8a272e[599]])
    define([], () => TexCodec);
